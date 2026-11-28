import type { Fact, Family, Profile } from "@/lib/navand/types";

const SHARE = /(vmess|vless|trojan|ss|ssr|hysteria2|hy2|hysteria|tuic):\/\/\S+/gi;

function hasShare(text: string) {
  SHARE.lastIndex = 0;
  return SHARE.test(text);
}

function shareLinks(text: string) {
  SHARE.lastIndex = 0;
  return text.match(SHARE) || [];
}

export function newId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function profile(partial: Omit<Profile, "id" | "createdAt">): Profile {
  return { ...partial, id: newId(), createdAt: Date.now() };
}

function fact(label: string, value: string | undefined | null): Fact | null {
  const v = (value ?? "").trim();
  if (!v) return null;
  return { label, value: v };
}

function facts(list: (Fact | null)[]): Fact[] {
  return list.filter((item): item is Fact => Boolean(item));
}

export function b64decode(input: string): string {
  const clean = input.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
  const pad = clean + "=".repeat((4 - (clean.length % 4)) % 4);
  const bytes = Uint8Array.from(atob(pad), (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function splitName(value: string) {
  const i = value.lastIndexOf("#");
  if (i < 0) return { body: value, name: "" };
  return { body: value.slice(0, i), name: safeDecode(value.slice(i + 1)).trim() };
}

function portOk(port: string) {
  const n = Number(port);
  return Number.isInteger(n) && n >= 1 && n <= 65535;
}

function hostPort(hp: string) {
  if (hp.startsWith("[")) {
    const end = hp.indexOf("]");
    if (end < 0) return { host: hp, port: "" };
    return { host: hp.slice(1, end), port: hp.slice(end + 2) };
  }
  const c = hp.lastIndexOf(":");
  if (c < 0) return { host: hp, port: "" };
  return { host: hp.slice(0, c), port: hp.slice(c + 1) };
}

function userHost(body: string) {
  const qIdx = body.indexOf("?");
  const main = qIdx < 0 ? body : body.slice(0, qIdx);
  const query = new URLSearchParams(qIdx < 0 ? "" : body.slice(qIdx + 1));
  const at = main.lastIndexOf("@");
  if (at < 0) return null;
  const user = safeDecode(main.slice(0, at));
  const { host, port } = hostPort(main.slice(at + 1));
  return { user, host, port, query };
}

function shortSecret(value: string) {
  if (value.length <= 10) return "وارد شده";
  return `${value.slice(0, 4)}…${value.slice(-2)}`;
}

function shareProfile(input: {
  family?: Family;
  protocol: string;
  name: string;
  host: string;
  port: string;
  raw: string;
  facts: Fact[];
  issues: string[];
}): Profile {
  const endpoint = input.host ? (input.port ? `${input.host}:${input.port}` : input.host) : "بدون سرور";
  const issues = [...input.issues];
  if (/^(example\.(com|org|net))$/i.test(input.host)) issues.push("میزبان نمونه است و به جایی وصل نمی‌شود.");
  return profile({
    family: input.family ?? "v2ray",
    protocol: input.protocol,
    name: input.name || input.protocol,
    endpoint,
    raw: input.raw.trim(),
    facts: input.facts,
    issues,
  });
}

function parseVmess(payload: string, raw: string): Profile {
  let json: Record<string, string> = {};
  try {
    const text = payload.trim().startsWith("{") ? payload.trim() : b64decode(payload.trim());
    json = JSON.parse(text) as Record<string, string>;
  } catch {
    return shareProfile({
      protocol: "VMess",
      name: "VMess ناخوانا",
      host: "",
      port: "",
      raw,
      facts: [],
      issues: ["بدنهٔ vmess نه JSON معتبر است و نه Base64 آن."],
    });
  }
  const host = String(json.add || json.host || "");
  const port = String(json.port || "");
  const issues: string[] = [];
  if (!host) issues.push("آدرس سرور (add) خالی است.");
  if (!portOk(port)) issues.push("پورت معتبر نیست.");
  if (!json.id) issues.push("شناسهٔ کاربر (id) خالی است.");
  return shareProfile({
    protocol: "VMess",
    name: String(json.ps || ""),
    host,
    port,
    raw,
    issues,
    facts: facts([
      fact("شبکه", String(json.net || "tcp")),
      fact("TLS", String(json.tls || "خاموش")),
      fact("مسیر", String(json.path || "")),
      fact("هاست هدر", String(json.host || "")),
      fact("شناسه", json.id ? shortSecret(String(json.id)) : ""),
    ]),
  });
}

function parseUserLink(protocol: string, payload: string, raw: string, secretLabel: string): Profile {
  const { body, name } = splitName(payload);
  const parsed = userHost(body);
  if (!parsed) {
    return shareProfile({
      protocol,
      name: name || `${protocol} ناخوانا`,
      host: "",
      port: "",
      raw,
      facts: [],
      issues: ["شکل لینک باید secret@host:port باشد."],
    });
  }
  const issues: string[] = [];
  if (!parsed.host) issues.push("میزبان خالی است.");
  if (!portOk(parsed.port)) issues.push("پورت معتبر نیست.");
  if (!parsed.user) issues.push(`${secretLabel} خالی است.`);
  const security = parsed.query.get("security") || parsed.query.get("tls") || "";
  const network = parsed.query.get("type") || parsed.query.get("net") || "";
  return shareProfile({
    protocol,
    name,
    host: parsed.host,
    port: parsed.port,
    raw,
    issues,
    facts: facts([
      fact(secretLabel, shortSecret(parsed.user)),
      fact("امنیت", security),
      fact("شبکه", network),
      fact("SNI", parsed.query.get("sni") || parsed.query.get("peer") || ""),
      fact("جریان", parsed.query.get("flow") || ""),
      fact("مسیر", parsed.query.get("path") || parsed.query.get("serviceName") || ""),
      fact("رمزنگاری", protocol === "VLESS" ? parsed.query.get("encryption") || "none" : ""),
    ]),
  });
}

function parseSs(payload: string, raw: string): Profile {
  const { body, name } = splitName(payload);
  let method = "";
  let password = "";
  let host = "";
  let port = "";
  const at = body.lastIndexOf("@");
  try {
    if (at > 0) {
      let userinfo = body.slice(0, at);
      if (!userinfo.includes(":")) userinfo = b64decode(userinfo);
      const cut = userinfo.indexOf(":");
      method = userinfo.slice(0, cut);
      password = userinfo.slice(cut + 1);
      const hp = hostPort(body.slice(at + 1));
      host = hp.host;
      port = hp.port;
    } else {
      const decoded = b64decode(body);
      const parsed = userHost(decoded);
      if (!parsed) throw new Error("bad");
      const cut = parsed.user.indexOf(":");
      method = parsed.user.slice(0, cut);
      password = parsed.user.slice(cut + 1);
      host = parsed.host;
      port = parsed.port;
    }
  } catch {
    return shareProfile({
      protocol: "Shadowsocks",
      name: name || "Shadowsocks ناخوانا",
      host: "",
      port: "",
      raw,
      facts: [],
      issues: ["لینک Shadowsocks رمزگشایی نشد."],
    });
  }
  const issues: string[] = [];
  if (!host) issues.push("میزبان خالی است.");
  if (!portOk(port)) issues.push("پورت معتبر نیست.");
  if (!method || !password) issues.push("روش یا رمز خالی است.");
  return shareProfile({
    protocol: "Shadowsocks",
    name,
    host,
    port,
    raw,
    issues,
    facts: facts([fact("روش", method), fact("رمز", password ? shortSecret(password) : "")]),
  });
}

function parseSsr(payload: string, raw: string): Profile {
  try {
    const text = b64decode(splitName(payload).body);
    const [main, query = ""] = text.split("/?");
    const [host, port, proto, method] = main.split(":");
    const params = new URLSearchParams(query);
    const remarks = params.get("remarks") ? b64decode(params.get("remarks") || "") : "";
    const issues = ["SSR قدیمی است و خیلی از کلاینت‌های جدید آن را کنار گذاشته‌اند."];
    if (!host || !portOk(port || "")) issues.push("میزبان یا پورت معتبر نیست.");
    return shareProfile({
      protocol: "ShadowsocksR",
      name: remarks,
      host: host || "",
      port: port || "",
      raw,
      issues,
      facts: facts([fact("پروتکل", proto), fact("روش", method)]),
    });
  } catch {
    return shareProfile({
      protocol: "ShadowsocksR",
      name: "SSR ناخوانا",
      host: "",
      port: "",
      raw,
      facts: [],
      issues: ["لینک SSR رمزگشایی نشد."],
    });
  }
}

function parseShare(link: string): Profile {
  const match = link.match(/^(vmess|vless|trojan|ss|ssr|hysteria2|hy2|hysteria|tuic):\/\/([\s\S]+)$/i);
  if (!match) {
    return shareProfile({
      protocol: "ناشناخته",
      name: "لینک ناخوانا",
      host: "",
      port: "",
      raw: link,
      facts: [],
      issues: ["این خط لینک پروتکل شناخته‌شده نیست."],
    });
  }
  const scheme = match[1].toLowerCase();
  const payload = match[2];
  if (scheme === "vmess") return parseVmess(payload, link);
  if (scheme === "vless") return parseUserLink("VLESS", payload, link, "شناسه");
  if (scheme === "trojan") return parseUserLink("Trojan", payload, link, "رمز");
  if (scheme === "ss") return parseSs(payload, link);
  if (scheme === "ssr") return parseSsr(payload, link);
  if (scheme === "hysteria2" || scheme === "hy2") return parseUserLink("Hysteria2", payload, link, "رمز");
  if (scheme === "hysteria") return parseUserLink("Hysteria", payload, link, "رمز");
  return parseUserLink("TUIC", payload, link, "رمز");
}

const WG_KEY = /^[A-Za-z0-9+/]{42,44}={0,2}$/;

function wgSections(text: string) {
  const map = new Map<string, string>();
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith(";") || trimmed.startsWith("[")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 0) continue;
    map.set(trimmed.slice(0, eq).trim().toLowerCase(), trimmed.slice(eq + 1).trim());
  }
  return map;
}

function parseWireGuard(text: string): Profile {
  const map = wgSections(text);
  const endpoint = map.get("endpoint") || "";
  const { host, port } = hostPort(endpoint);
  const amneziaKeys = ["jc", "jmin", "jmax", "s1", "s2", "h1", "h2", "h3", "h4"];
  const amnezia = amneziaKeys.some((key) => map.has(key));
  const issues: string[] = [];
  const priv = map.get("privatekey") || "";
  const pub = map.get("publickey") || "";
  if (!WG_KEY.test(priv)) issues.push("PrivateKey باید کلید Base64 سی و دو بایتی باشد.");
  if (!WG_KEY.test(pub)) issues.push("PublicKey همتا معتبر نیست.");
  if (!host || !portOk(port)) issues.push("Endpoint باید به شکل host:port باشد.");
  if (!map.get("address")) issues.push("Address اینترفیس خالی است.");
  if (!map.get("allowedips")) issues.push("AllowedIPs خالی است.");
  const nameLine = text.match(/^\s*#\s*name\s*[:=]\s*(.+)$/im);
  return shareProfile({
    family: amnezia ? "amnezia" : "wireguard",
    protocol: amnezia ? "AmneziaWG" : "WireGuard",
    name: nameLine?.[1]?.trim() || "",
    host,
    port,
    raw: text.trim(),
    issues,
    facts: facts([
      fact("آدرس", map.get("address")),
      fact("DNS", map.get("dns")),
      fact("AllowedIPs", map.get("allowedips")),
      fact("Keepalive", map.get("persistentkeepalive")),
      fact("MTU", map.get("mtu")),
      fact("کلید همتا", pub ? shortSecret(pub) : ""),
      amnezia ? fact("Jc / Jmin / Jmax", [map.get("jc"), map.get("jmin"), map.get("jmax")].filter(Boolean).join(" · ")) : null,
      amnezia ? fact("H1–H4", ["h1", "h2", "h3", "h4"].map((key) => map.get(key) || "—").join(" · ")) : null,
    ]),
  });
}

function parseOpenVpn(text: string): Profile {
  const remotes = [...text.matchAll(/^\s*remote\s+(\S+)(?:\s+(\d+))?(?:\s+(\S+))?/gim)];
  const proto = text.match(/^\s*proto\s+(\S+)/im)?.[1] || remotes[0]?.[3] || "";
  const dev = text.match(/^\s*dev\s+(\S+)/im)?.[1] || "";
  const cipher = text.match(/^\s*cipher\s+(\S+)/im)?.[1] || "";
  const auth = text.match(/^\s*auth\s+(\S+)/im)?.[1] || "";
  const host = remotes[0]?.[1] || "";
  const port = remotes[0]?.[2] || (proto.includes("udp") ? "1194" : "443");
  const issues: string[] = [];
  if (!remotes.length) issues.push("خط remote (میزبان) پیدا نشد.");
  if (host && remotes[0]?.[2] && !portOk(remotes[0][2])) issues.push("پورت remote معتبر نیست.");
  if (!/<ca>/i.test(text) && !/ca\s+\S+/i.test(text)) issues.push("گواهی CA داخل فایل نیست.");
  const nameLine = text.match(/^\s*#\s*name\s*[:=]\s*(.+)$/im);
  return shareProfile({
    family: "openvpn",
    protocol: "OpenVPN",
    name: nameLine?.[1]?.trim() || "",
    host,
    port,
    raw: text.trim(),
    issues,
    facts: facts([
      fact("پروتکل", proto),
      fact("دستگاه", dev),
      fact("رمز", cipher),
      fact("احراز", auth),
      fact("ریموت اضافه", remotes.length > 1 ? String(remotes.length - 1) : ""),
      fact("کاربر/رمز", /auth-user-pass/i.test(text) ? "فایل درخواست ورود دارد" : ""),
    ]),
  });
}

const KEY_ALIAS: Record<string, string> = {
  server: "server",
  host: "server",
  سرور: "server",
  آدرس: "server",
  username: "username",
  user: "username",
  کاربر: "username",
  "نام‌کاربری": "username",
  نامکاربری: "username",
  password: "password",
  pass: "password",
  رمز: "password",
  psk: "psk",
  ipsec: "psk",
  کلید: "psk",
  "پیش‌اشتراکی": "psk",
  group: "group",
  گروه: "group",
  client: "client",
  کلاینت: "client",
  "ipsec-id": "ipsecId",
  ipsecid: "ipsecId",
  شناسه: "ipsecId",
};

function keyed(text: string) {
  const out: Record<string, string> = {};
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const match = trimmed.match(/^(?:#\s*)?([^\s:=]+)\s*[:=]\s*(.*)$/);
    if (!match) continue;
    const key = KEY_ALIAS[match[1].trim().toLowerCase()] || KEY_ALIAS[match[1].trim()];
    if (key) out[key] = match[2].trim();
  }
  return out;
}

function parseL2tp(text: string, fields: Record<string, string>): Profile {
  const issues: string[] = [];
  if (!fields.server) issues.push("سرور خالی است.");
  if (!fields.username) issues.push("نام کاربری خالی است.");
  if (!fields.password) issues.push("رمز خالی است.");
  if (!fields.psk) issues.push("کلید پیش‌اشتراکی IPsec خالی است.");
  return shareProfile({
    family: "l2tp",
    protocol: "L2TP/IPsec",
    name: "",
    host: fields.server || "",
    port: "",
    raw: text.trim(),
    issues,
    facts: facts([
      fact("کاربر", fields.username),
      fact("رمز", fields.password ? "وارد شده" : ""),
      fact("کلید IPsec", fields.psk ? shortSecret(fields.psk) : ""),
      fact("شناسه IPsec", fields.ipsecId || "خالی"),
    ]),
  });
}

function parseCisco(text: string, fields: Record<string, string>): Profile {
  const issues: string[] = [];
  const server = (fields.server || "").replace(/^https?:\/\//, "").replace(/\/$/, "");
  if (!server) issues.push("آدرس سرور خالی است.");
  if (!fields.username) issues.push("نام کاربری خالی است. موقع وصل شدن هم می‌توانی واردش کنی.");
  const client = (fields.client || "anyconnect").toLowerCase();
  return shareProfile({
    family: "cisco",
    protocol: client.includes("open") ? "OpenConnect" : "Cisco AnyConnect",
    name: "",
    host: server,
    port: "",
    raw: text.trim(),
    issues,
    facts: facts([
      fact("کاربر", fields.username),
      fact("رمز", fields.password ? "وارد شده" : "موقع اتصال"),
      fact("گروه", fields.group),
      fact("کلاینت", client.includes("open") ? "OpenConnect" : "Cisco Secure Client"),
    ]),
  });
}

function looksOpenVpn(text: string) {
  return /<ca>/i.test(text) || /^\s*remote\s+\S+/im.test(text) || /^\s*client\s*$/im.test(text);
}

function looksKeyedVpn(text: string) {
  const fields = keyed(text);
  return Boolean(fields.server);
}

export function parseBundle(input: string): Profile[] {
  const text = input.replace(/^\uFEFF/, "").trim();
  if (!text) return [];

  if (/\[Interface\]|\[Peer\]/i.test(text)) return [parseWireGuard(text)];
  if (looksOpenVpn(text) && !hasShare(text)) return [parseOpenVpn(text)];

  const head = text.slice(0, 80).toLowerCase();
  const fields = keyed(text);
  const ciscoHint = /cisco|anyconnect|openconnect|سیسکو/.test(head) || Boolean(fields.group) || /cisco|anyconnect/.test((fields.client || "").toLowerCase());
  const l2tpHint = /l2tp|ال.?تو.?تی.?پی/.test(head) || Boolean(fields.psk);
  if (looksKeyedVpn(text) && (ciscoHint || l2tpHint) && !hasShare(text)) {
    if (l2tpHint && !ciscoHint) return [parseL2tp(text, fields)];
    if (ciscoHint && !l2tpHint) return [parseCisco(text, fields)];
    if (fields.psk) return [parseL2tp(text, fields)];
    return [parseCisco(text, fields)];
  }

  if (/^\s*proxies\s*:/m.test(text) || /^\s*proxy-groups\s*:/m.test(text)) {
    return [
      shareProfile({
        protocol: "Clash",
        name: "فایل کلش",
        host: "",
        port: "",
        raw: text,
        facts: [],
        issues: ["این فایل کلش/متاست. لینک vless یا vmess یا فایل کانفیگ را جدا بچسبان."],
      }),
    ];
  }

  let body = text;
  if (!body.includes("://") && !body.includes("\n") && body.length > 24) {
    try {
      const decoded = b64decode(body);
      if (decoded.includes("://")) body = decoded;
    } catch {
      /* plain text */
    }
  }

  const links = shareLinks(body);
  if (links.length) return links.map((link) => parseShare(link.trim()));

  return [
    shareProfile({
      protocol: "ناشناخته",
      name: "خوانده نشد",
      host: "",
      port: "",
      raw: text.slice(0, 4000),
      facts: [],
      issues: ["نه لینک وی‌تو‌ری بود، نه فایل وایرگارد یا اوپن‌وی‌پی‌ان، نه فرم L2TP/سیسکو."],
    }),
  ];
}

export function buildL2tp(input: { name: string; server: string; username: string; password: string; psk: string; ipsecId: string }) {
  const raw = [
    "# navand l2tp",
    input.name ? `# name: ${input.name}` : "",
    `server: ${input.server.trim()}`,
    `username: ${input.username.trim()}`,
    `password: ${input.password}`,
    `psk: ${input.psk}`,
    `ipsec-id: ${input.ipsecId.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
  const [parsed] = parseBundle(raw);
  if (input.name.trim()) parsed.name = input.name.trim();
  return parsed;
}

export function buildCisco(input: { name: string; server: string; username: string; password: string; group: string; client: string }) {
  const raw = [
    "# navand cisco",
    input.name ? `# name: ${input.name}` : "",
    `server: ${input.server.trim()}`,
    `username: ${input.username.trim()}`,
    `password: ${input.password}`,
    `group: ${input.group.trim()}`,
    `client: ${input.client}`,
  ]
    .filter(Boolean)
    .join("\n");
  const [parsed] = parseBundle(raw);
  if (input.name.trim()) parsed.name = input.name.trim();
  return parsed;
}

export function fileNameFor(item: Profile) {
  const base = (item.name || item.protocol).replace(/[^\w\u0600-\u06FF.-]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "navand";
  if (item.family === "wireguard" || item.family === "amnezia") return `${base}.conf`;
  if (item.family === "openvpn") return `${base}.ovpn`;
  return `${base}.txt`;
}

export const SAMPLES: { label: string; text: string }[] = [
  {
    label: "نمونهٔ VLESS",
    text: "vless://123e4567-e89b-12d3-a456-426614174000@example.com:443?encryption=none&security=tls&sni=example.com&type=ws&path=%2Fnavand#نمونه-VLESS",
  },
  {
    label: "نمونهٔ وایرگارد",
    text: `[Interface]
# name: نمونه وایرگارد
PrivateKey = AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=
Address = 10.7.0.2/32
DNS = 1.1.1.1

[Peer]
PublicKey = AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=
Endpoint = example.com:51820
AllowedIPs = 0.0.0.0/0, ::/0
PersistentKeepalive = 25`,
  },
  {
    label: "نمونهٔ آمنزیا",
    text: `[Interface]
# name: نمونه آمنزیا
PrivateKey = AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=
Address = 10.8.1.3/32
DNS = 1.1.1.1
Jc = 4
Jmin = 40
Jmax = 70
S1 = 0
S2 = 0
H1 = 1
H2 = 2
H3 = 3
H4 = 4

[Peer]
PublicKey = AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=
Endpoint = example.com:39743
AllowedIPs = 0.0.0.0/0, ::/0`,
  },
];
