import type { Inbound, PanelKind } from "@/lib/types";

export type PanelRequest = {
  op: "list" | "addClient";
  kind: PanelKind;
  baseUrl: string;
  basePath: string;
  username: string;
  password: string;
  inboundId?: number;
  protocol?: string;
  email?: string;
  secret?: string;
  subId?: string;
  totalBytes?: number;
  expiryTime?: number;
  limitIp?: number;
  tgId?: string;
  publicHost?: string;
  subBase?: string;
};

export type PanelResponse =
  | { ok: true; op: "list"; inbounds: Inbound[]; msg: string }
  | { ok: true; op: "addClient"; subLink: string; configLink: string; protocol: string; msg: string }
  | { ok: false; error: string };

function fail(error: string): PanelResponse {
  return { ok: false, error };
}

function isBlockedHost(hostname: string) {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h === "metadata.google.internal") {
    return true;
  }
  if (h === "::1" || h === "0:0:0:0:0:0:0:1") return true;
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  if (!m) return false;
  const n = m.slice(1).map(Number);
  if (n.some((part) => part > 255)) return true;
  const [a, b] = n;
  if (a === 10 || a === 127 || a === 0) return true;
  if (a === 169 && b === 254) return true;
  if (a === 192 && b === 168) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}

function apiRoot(baseUrl: string, basePath: string) {
  let url: URL;
  try {
    url = new URL(baseUrl.trim());
  } catch {
    throw new Error("آدرس پنل معتبر نیست.");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("فقط http یا https.");
  if (url.username || url.password) throw new Error("رمز را در فیلد خودش بنویس، نه داخل آدرس.");
  if (isBlockedHost(url.hostname)) throw new Error("آدرس داخلی مجاز نیست. پنل باید دامنه یا IP عمومی باشد.");
  let prefix = basePath.trim();
  if (prefix) {
    if (!prefix.startsWith("/")) prefix = `/${prefix}`;
    prefix = prefix.replace(/\/+$/, "");
  } else {
    prefix = url.pathname.replace(/\/+$/, "");
    if (prefix === "/") prefix = "";
  }
  const origin = `${url.protocol}//${url.host}`;
  return {
    origin,
    login: `${origin}${prefix}/login`,
    inbounds: `${origin}${prefix}/panel/api/inbounds`,
  };
}

function cookieHeader(res: Response) {
  const list = typeof res.headers.getSetCookie === "function" ? res.headers.getSetCookie() : [];
  const raw = list.length ? list : [res.headers.get("set-cookie") ?? ""].filter(Boolean);
  return raw
    .map((part) => part.split(";")[0]?.trim())
    .filter(Boolean)
    .join("; ");
}

function netError(e: unknown) {
  if (e instanceof Error) {
    const code = (e as { cause?: { code?: string } }).cause?.code ?? "";
    if (code === "ENOTFOUND") return "دامنه پنل پیدا نشد.";
    if (code === "ECONNREFUSED") return "اتصال رد شد. پورت را چک کن.";
    if (/certificate|CERT/i.test(`${e.message} ${code}`)) return "گواهی SSL پنل معتبر نیست.";
    if (/abort|timeout/i.test(e.message)) return "پنل به‌موقع پاسخ نداد.";
    return e.message || "خطای شبکه";
  }
  return "خطای شبکه";
}

async function login(loginUrl: string, username: string, password: string) {
  const attempts: { type: string; body: string }[] = [
    { type: "application/x-www-form-urlencoded", body: new URLSearchParams({ username, password }).toString() },
    { type: "application/json", body: JSON.stringify({ username, password }) },
  ];
  let last = "ورود ناموفق بود.";
  for (const attempt of attempts) {
    const res = await fetch(loginUrl, {
      method: "POST",
      redirect: "manual",
      headers: {
        "content-type": attempt.type,
        accept: "application/json",
        "x-requested-with": "XMLHttpRequest",
        "user-agent": "Mozilla/5.0 (compatible; KimiaLine/1.0)",
      },
      body: attempt.body,
      signal: AbortSignal.timeout(15000),
    });
    const cookie = cookieHeader(res);
    const text = await res.text();
    let json: { success?: boolean; msg?: string; obj?: { twoFactorRequired?: boolean; token?: string }; token?: string } | null =
      null;
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }
    if (json?.obj?.twoFactorRequired) {
      throw new Error("پنل رمز دومرحله‌ای می‌خواهد. برای اتصال ربات، موقتاً آن را خاموش کن.");
    }
    const token = json?.obj?.token || json?.token;
    const session = cookie || (token ? `3x-ui=${token}` : "");
    const ok = json?.success === true || ((res.status === 302 || res.status === 303) && session);
    if (ok && session) return session;
    if (typeof json?.msg === "string" && json.msg) last = json.msg;
    else if (res.status === 404) last = "مسیر ورود پیدا نشد. base path را چک کن.";
    else if (res.status >= 400) last = `ورود با خطای ${res.status} رد شد.`;
  }
  throw new Error(last);
}

function authHeaders(cookie: string, json = false): HeadersInit {
  return {
    cookie,
    accept: "application/json",
    "x-requested-with": "XMLHttpRequest",
    "user-agent": "Mozilla/5.0 (compatible; KimiaLine/1.0)",
    ...(json ? { "content-type": "application/json" } : {}),
  };
}

async function readJson(res: Response) {
  const text = await res.text();
  try {
    return JSON.parse(text) as { success?: boolean; msg?: string; obj?: unknown };
  } catch {
    throw new Error(res.status === 404 ? "مسیر API پیدا نشد. base path را چک کن." : `پاسخ پنل خوانا نبود (${res.status}).`);
  }
}

function asObj(v: unknown): Record<string, unknown> {
  if (!v) return {};
  if (typeof v === "string") {
    try {
      const parsed = JSON.parse(v) as unknown;
      return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  if (typeof v === "object") return v as Record<string, unknown>;
  return {};
}

function parseInbounds(obj: unknown): Inbound[] {
  const list = Array.isArray(obj) ? obj : [];
  return list
    .map((item) => {
      const row = asObj(item);
      const settings = asObj(row.settings);
      const clients = Array.isArray(settings.clients) ? settings.clients.length : 0;
      return {
        id: Number(row.id) || 0,
        remark: String(row.remark ?? ""),
        protocol: String(row.protocol ?? ""),
        port: Number(row.port) || 0,
        enable: row.enable !== false,
        clientCount: clients,
      } satisfies Inbound;
    })
    .filter((row) => row.id > 0);
}

async function panelGet(url: string, cookie: string) {
  let res = await fetch(url, { headers: authHeaders(cookie), signal: AbortSignal.timeout(15000) });
  if (res.status === 404 || res.status === 405) {
    res = await fetch(url, { method: "POST", headers: authHeaders(cookie), signal: AbortSignal.timeout(15000) });
  }
  const json = await readJson(res);
  if (json.success === false) throw new Error(json.msg || "پنل درخواست را رد کرد.");
  return json;
}

function clientObject(input: PanelRequest) {
  const protocol = (input.protocol || "vless").toLowerCase();
  const secret = input.secret || "";
  const common = {
    email: input.email,
    enable: true,
    limitIp: input.limitIp ?? 0,
    totalGB: input.totalBytes ?? 0,
    expiryTime: input.expiryTime ?? 0,
    subId: input.subId,
    tgId: input.tgId ?? "",
    reset: 0,
    comment: input.email,
  };
  if (protocol.startsWith("hysteria")) return { ...common, auth: secret, id: secret };
  if (["trojan", "l2tp", "pptp", "openvpn", "openconnect", "sstp", "ikev2", "anytls", "naive"].includes(protocol)) {
    return { ...common, password: secret, id: secret };
  }
  if (["shadowsocks", "ss", "mtproto", "wg", "wireguard", "wg-c", "awg", "amneziawg", "gre", "ssh"].includes(protocol)) {
    return { ...common, id: input.email, password: secret };
  }
  return { ...common, id: secret, flow: protocol === "vless" ? "xtls-rprx-vision" : "" };
}

function hostOf(publicHost: string, origin: string) {
  let host = publicHost.trim();
  if (!host) host = new URL(origin).hostname;
  host = host.replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/:\d+$/, "");
  return host;
}

function subLinkOf(subBase: string, origin: string, subId: string) {
  const base = subBase.trim().replace(/\/+$/, "");
  if (base) return `${base}/${subId}`;
  return `${origin}/sub/${subId}`;
}

function buildConfig(opts: {
  protocol: string;
  secret: string;
  host: string;
  port: number;
  remark: string;
  streamSettings: unknown;
  email: string;
}) {
  const stream = asObj(opts.streamSettings);
  const network = String(stream.network ?? "tcp");
  const security = String(stream.security ?? "none");
  const protocol = opts.protocol.toLowerCase();
  const hash = encodeURIComponent(opts.remark || opts.email);
  const q = new URLSearchParams();
  q.set("type", network);
  if (protocol === "vless" || protocol === "trojan") q.set("security", security);
  const rs = asObj(stream.realitySettings);
  const inner = asObj(rs.settings);
  const sni = String((Array.isArray(rs.serverNames) ? rs.serverNames[0] : "") || rs.serverName || inner.serverName || "");
  const pbk = String(rs.publicKey || inner.publicKey || "");
  const sid = String((Array.isArray(rs.shortIds) ? rs.shortIds[0] : "") || "");
  const fp = String(inner.fingerprint || "chrome");
  const tls = asObj(stream.tlsSettings);
  const tlsName = String(tls.serverName || "");
  if (security === "reality") {
    if (sni) q.set("sni", sni);
    if (pbk) q.set("pbk", pbk);
    if (sid) q.set("sid", sid);
    q.set("fp", fp);
    q.set("spx", String(inner.spiderX || "/"));
    if (protocol === "vless") q.set("flow", "xtls-rprx-vision");
  } else if (security === "tls" && tlsName) {
    q.set("sni", tlsName);
  }
  if (network === "ws") {
    const ws = asObj(stream.wsSettings);
    q.set("path", String(ws.path || "/"));
    const headers = asObj(ws.headers);
    if (headers.Host) q.set("host", String(headers.Host));
  }
  if (network === "grpc") {
    const grpc = asObj(stream.grpcSettings);
    if (grpc.serviceName) q.set("serviceName", String(grpc.serviceName));
  }
  if (protocol === "vless") {
    q.set("encryption", "none");
    return `vless://${opts.secret}@${opts.host}:${opts.port}?${q.toString()}#${hash}`;
  }
  if (protocol === "trojan") {
    return `trojan://${encodeURIComponent(opts.secret)}@${opts.host}:${opts.port}?${q.toString()}#${hash}`;
  }
  if (protocol === "vmess") {
    const payload = {
      v: "2",
      ps: opts.remark || opts.email,
      add: opts.host,
      port: String(opts.port),
      id: opts.secret,
      aid: "0",
      net: network,
      type: "none",
      host: q.get("host") ?? "",
      path: q.get("path") ?? "",
      tls: security === "tls" ? "tls" : "",
      sni: q.get("sni") ?? "",
    };
    return `vmess://${Buffer.from(JSON.stringify(payload)).toString("base64")}`;
  }
  return "";
}

export async function runPanel(input: PanelRequest): Promise<PanelResponse> {
  try {
    if (!input.baseUrl?.trim()) return fail("آدرس پنل خالی است.");
    if (!input.username?.trim() || !input.password) return fail("نام کاربری و رمز پنل را بنویس.");
    const root = apiRoot(input.baseUrl, input.basePath || "");
    const cookie = await login(root.login, input.username.trim(), input.password);
    if (input.op === "list") {
      const json = await panelGet(`${root.inbounds}/list`, cookie);
      const inbounds = parseInbounds(json.obj);
      const kind = input.kind === "heimdall" ? "Heimdall" : "vpn-ui";
      return { ok: true, op: "list", inbounds, msg: `${kind} وصل شد. ${inbounds.length} اینباند دیده شد.` };
    }
    const inboundId = Number(input.inboundId);
    if (!inboundId) return fail("اینباند انتخاب نشده.");
    const settings = JSON.stringify({ clients: [clientObject(input)] });
    const form = new URLSearchParams();
    form.set("id", String(inboundId));
    form.set("settings", settings);
    let added = await fetch(`${root.inbounds}/addClient`, {
      method: "POST",
      headers: { ...authHeaders(cookie), "content-type": "application/x-www-form-urlencoded" },
      body: form,
      signal: AbortSignal.timeout(15000),
    });
    let body = await readJson(added);
    if (body.success !== true) {
      added = await fetch(`${root.inbounds}/addClient`, {
        method: "POST",
        headers: authHeaders(cookie, true),
        body: JSON.stringify({ id: inboundId, settings }),
        signal: AbortSignal.timeout(15000),
      });
      body = await readJson(added);
    }
    if (body.success !== true) return fail(body.msg || "ساخت کاربر روی پنل رد شد.");
    let streamSettings: unknown;
    let protocol = input.protocol || "vless";
    let port = 443;
    let remark = input.email || "kimia";
    try {
      const detail = await panelGet(`${root.inbounds}/get/${inboundId}`, cookie);
      const row = asObj(detail.obj);
      streamSettings = row.streamSettings;
      protocol = String(row.protocol || protocol);
      port = Number(row.port) || port;
      remark = String(row.remark || remark);
    } catch {
      streamSettings = undefined;
    }
    const subId = input.subId || "";
    const sub = subLinkOf(input.subBase || "", root.origin, subId);
    const config =
      buildConfig({
        protocol,
        secret: input.secret || "",
        host: hostOf(input.publicHost || "", root.origin),
        port,
        remark,
        streamSettings,
        email: input.email || "kimia",
      }) || sub;
    return { ok: true, op: "addClient", subLink: sub, configLink: config, protocol, msg: body.msg || "کاربر ساخته شد." };
  } catch (error) {
    return fail(netError(error));
  }
}
