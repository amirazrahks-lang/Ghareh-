import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Plus, c as KeyRound, d as Cable, f as Building2, i as Shield, l as Hexagon, n as Waypoints, o as Paintbrush, p as BookOpen, s as Layers, t as X, u as Check } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DLehsvXl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var GUIDES = [
	{
		id: "app",
		title: "نصب خود نوند روی اندروید",
		steps: [
			"نوند دفتر کانفیگ است، نه جایگزین موتور تونل. کانفیگ را می‌خواند، تب‌بندی می‌کند و برای برنامهٔ اصلی همان پروتکل آماده می‌کند. اندروید اجازه نمی‌دهد یک صفحهٔ وب VpnService بسازد و کل ترافیک گوشی را بگیرد.",
			"لینک نوند را در کروم اندروید باز کن. مرورگر داخل تلگرام یا اینستاگرام نصب را درست نشان نمی‌دهد؛ از منوی آن‌ها «باز کردن در کروم» را بزن.",
			"منوی سه‌نقطهٔ کروم، سپس «نصب برنامه» یا «افزودن به صفحهٔ اصلی».",
			"آیکون نوند را باز کن. کانفیگ‌ها روی همین گوشی و داخل همین مرورگر می‌مانند. پاک کردن دادهٔ کروم آن‌ها را پاک می‌کند.",
			"برای وصل شدن واقعی، پروفایل را باز کن و «فرستادن به برنامه» یا «دانلود» را بزن و بقیهٔ این راهنما را برای همان پروتکل دنبال کن."
		]
	},
	{
		id: "v2ray",
		title: "وی‌تو‌ری با v2rayNG",
		steps: [
			"این تب لینک‌های VLESS، VMess، Trojan، Shadowsocks، Hysteria2 و TUIC را می‌فهمد.",
			"برنامهٔ v2rayNG را از انتشار رسمی گیت‌هاب 2dust/v2rayNG بگیر. پلی‌استور معمولاً آن را ندارد. نسخه را تازه نگه دار تا Hysteria2 و TUIC را داشته باشد.",
			"اگر اندروید جلوی نصب را گرفت: تنظیمات، امنیت، اجازهٔ نصب از همان مرورگر یا فایل‌منیجر.",
			"در نوند پروفایل سالم را باز کن و «کپی لینک» را بزن. در v2rayNG علامت به‌علاوه، سپس «Import config from clipboard».",
			"اگر اشتراک داری، در نوند بخش افزودن آدرس ساب را بده تا لینک‌ها جدا ذخیره شوند. همان متن را هم می‌توانی یکجا در v2rayNG از کلیپ‌بورد وارد کنی.",
			"پروفایل را لمس کن تا انتخاب شود. دکمهٔ V پایین را بزن و اجازهٔ VPN را بده.",
			"ساعت گوشی باید خودکار باشد. اگر Reality وصل نشد، SNI و نوع شبکه را با چیزی که فروشنده داده در جزئیات نوند مقایسه کن."
		]
	},
	{
		id: "wireguard",
		title: "وایرگارد",
		steps: [
			"از گوگل‌پلی برنامهٔ WireGuard، سازندهٔ WireGuard Development Team، را نصب کن.",
			"در نوند پروفایل را باز کن و «دانلود» را بزن تا فایل conf بیاید. یا اگر پیکربندی کوتاه است، QR را با خود وایرگارد اسکن کن.",
			"در وایرگارد به‌علاوه، Import from file or archive، همان فایل.",
			"نام تونل را روشن کن و اجازهٔ VPN را بده.",
			"اگر AllowedIPs برابر 0.0.0.0/0 باشد همه‌چیز از تونل می‌رود. اگر فقط یک شبکه باشد، فقط همان مسیر می‌رود.",
			"فایل آمنزیا را اینجا وارد نکن. پارامترهای Jc و H1 را وایرگارد رسمی نمی‌فهمد."
		]
	},
	{
		id: "amnezia",
		title: "آمنزیا (AmneziaWG)",
		steps: [
			"AmneziaWG همان وایرگارد به‌علاوهٔ پارامترهای مبهم‌سازی Jc، Jmin، Jmax، S1، S2 و H1 تا H4 است. نوند اگر این‌ها را ببیند پروفایل را خودش می‌برد تب آمنزیا.",
			"برنامهٔ AmneziaVPN را از گوگل‌پلی یا مخزن رسمی amnezia-vpn/amnezia-client نصب کن. وایرگارد رسمی این فایل را رد می‌کند یا وصل نمی‌شود.",
			"فایل conf را از نوند دانلود کن. در AmneziaVPN گزینهٔ داشتن کانفیگ آماده / Import را بزن و فایل را انتخاب کن. اگر آن دکمه را ندیدی، از فایل‌منیجر فایل را Share کن و AmneziaVPN را به عنوان مقصد بده.",
			"اتصال را روشن کن و اجازهٔ VPN را بده.",
			"اعداد Jc و H را عوض نکن؛ باید با سرور یکی باشند."
		]
	},
	{
		id: "openvpn",
		title: "اوپن‌وی‌پی‌ان",
		steps: [
			"از گوگل‌پلی OpenVPN Connect، ناشر OpenVPN، را نصب کن. این کلاینت رسمی است.",
			"در نوند فایل ovpn را دانلود کن. اگر نوند گفت CA نیست، فایل ناقص است و وصل نخواهد شد.",
			"OpenVPN Connect را باز کن، Import Profile، File، همان ovpn.",
			"اگر داخل فایل auth-user-pass باشد، برنامه نام کاربری و رمز می‌خواهد. نوند این را در جزئیات می‌گوید.",
			"پروفایل را وصل کن و اجازهٔ VPN را بده. proto باید با سرور یکی باشد؛ UDP و TCP را قاطی نکن."
		]
	},
	{
		id: "l2tp",
		title: "L2TP / IPsec",
		steps: [
			"در نوند فرم ال‌تو‌تی‌پی را پر کن: سرور، نام کاربری، رمز، کلید پیش‌اشتراکی IPsec. شناسهٔ IPsec اغلب خالی است؛ بعضی سرورها همان نام کاربری را می‌خواهند.",
			"اندروید ۱۱ و قبل: تنظیمات، شبکه و اینترنت، VPN، افزودن. نوع را L2TP/IPSec PSK بگذار و چهار مقدار را از کارت نوند وارد کن. در سامسونگ مسیر معمولاً تنظیمات، اتصالات، تنظیمات بیشتر، VPN است.",
			"از اندروید ۱۲ گوگل L2TP و PPTP را از کلاینت داخلی حذف کرده. روی این نسخه‌ها تنظیمات گوشی دیگر این نوع را ندارد.",
			"روی اندروید ۱۲ به بعد باید یک کلاینت جدا که هنوز L2TP/IPsec PSK را بلد است نصب کنی و همان فیلدها را بدهی. اگر سرورت IKEv2 هم دارد، برنامهٔ رسمی strongSwan از پلی پایدارتر از L2TP است.",
			"L2TP روی شبکهٔ شلوغ و بعضی اپراتورها بسته می‌شود. اگر ساخت حساب درست است ولی وصل نمی‌شود، محدودیت از پروتکل است نه از نوند."
		]
	},
	{
		id: "cisco",
		title: "سیسکو AnyConnect",
		steps: [
			"از گوگل‌پلی Cisco Secure Client – AnyConnect را نصب کن. اسم قدیمی‌اش AnyConnect است.",
			"در نوند آدرس سرور را کپی کن. در برنامه: Connections، افزودن. Server Address همان میزبان است، معمولاً بدون مسیر اضافه. پورت پیش‌فرض ۴۴۳ است.",
			"پروفایل را بزن. نام کاربری، رمز، و اگر سرور Group خواست همان گروه نوند را بده.",
			"اجازهٔ VPN را بده. بعضی سرورها گواهی دستگاه یا توکن می‌خواهند؛ آن را نوند جایگزین نمی‌کند.",
			"جایگزین آزاد: برنامهٔ OpenConnect از پلی، با همان آدرس سرور. در فرم نوند کلاینت را OpenConnect بگذار تا یادت بماند کدام را نصب کرده‌ای."
		]
	}
];
var SHARE = /(vmess|vless|trojan|ss|ssr|hysteria2|hy2|hysteria|tuic):\/\/\S+/gi;
function hasShare(text) {
	SHARE.lastIndex = 0;
	return SHARE.test(text);
}
function shareLinks(text) {
	SHARE.lastIndex = 0;
	return text.match(SHARE) || [];
}
function newId() {
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function profile(partial) {
	return {
		...partial,
		id: newId(),
		createdAt: Date.now()
	};
}
function fact(label, value) {
	const v = (value ?? "").trim();
	if (!v) return null;
	return {
		label,
		value: v
	};
}
function facts(list) {
	return list.filter((item) => Boolean(item));
}
function b64decode(input) {
	const clean = input.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
	const pad = clean + "=".repeat((4 - clean.length % 4) % 4);
	const bytes = Uint8Array.from(atob(pad), (c) => c.charCodeAt(0));
	return new TextDecoder().decode(bytes);
}
function safeDecode(value) {
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}
function splitName(value) {
	const i = value.lastIndexOf("#");
	if (i < 0) return {
		body: value,
		name: ""
	};
	return {
		body: value.slice(0, i),
		name: safeDecode(value.slice(i + 1)).trim()
	};
}
function portOk(port) {
	const n = Number(port);
	return Number.isInteger(n) && n >= 1 && n <= 65535;
}
function hostPort(hp) {
	if (hp.startsWith("[")) {
		const end = hp.indexOf("]");
		if (end < 0) return {
			host: hp,
			port: ""
		};
		return {
			host: hp.slice(1, end),
			port: hp.slice(end + 2)
		};
	}
	const c = hp.lastIndexOf(":");
	if (c < 0) return {
		host: hp,
		port: ""
	};
	return {
		host: hp.slice(0, c),
		port: hp.slice(c + 1)
	};
}
function userHost(body) {
	const qIdx = body.indexOf("?");
	const main = qIdx < 0 ? body : body.slice(0, qIdx);
	const query = new URLSearchParams(qIdx < 0 ? "" : body.slice(qIdx + 1));
	const at = main.lastIndexOf("@");
	if (at < 0) return null;
	const user = safeDecode(main.slice(0, at));
	const { host, port } = hostPort(main.slice(at + 1));
	return {
		user,
		host,
		port,
		query
	};
}
function shortSecret(value) {
	if (value.length <= 10) return "وارد شده";
	return `${value.slice(0, 4)}…${value.slice(-2)}`;
}
function shareProfile$1(input) {
	const endpoint = input.host ? input.port ? `${input.host}:${input.port}` : input.host : "بدون سرور";
	const issues = [...input.issues];
	if (/^(example\.(com|org|net))$/i.test(input.host)) issues.push("میزبان نمونه است و به جایی وصل نمی‌شود.");
	return profile({
		family: input.family ?? "v2ray",
		protocol: input.protocol,
		name: input.name || input.protocol,
		endpoint,
		raw: input.raw.trim(),
		facts: input.facts,
		issues
	});
}
function parseVmess(payload, raw) {
	let json = {};
	try {
		const text = payload.trim().startsWith("{") ? payload.trim() : b64decode(payload.trim());
		json = JSON.parse(text);
	} catch {
		return shareProfile$1({
			protocol: "VMess",
			name: "VMess ناخوانا",
			host: "",
			port: "",
			raw,
			facts: [],
			issues: ["بدنهٔ vmess نه JSON معتبر است و نه Base64 آن."]
		});
	}
	const host = String(json.add || json.host || "");
	const port = String(json.port || "");
	const issues = [];
	if (!host) issues.push("آدرس سرور (add) خالی است.");
	if (!portOk(port)) issues.push("پورت معتبر نیست.");
	if (!json.id) issues.push("شناسهٔ کاربر (id) خالی است.");
	return shareProfile$1({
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
			fact("شناسه", json.id ? shortSecret(String(json.id)) : "")
		])
	});
}
function parseUserLink(protocol, payload, raw, secretLabel) {
	const { body, name } = splitName(payload);
	const parsed = userHost(body);
	if (!parsed) return shareProfile$1({
		protocol,
		name: name || `${protocol} ناخوانا`,
		host: "",
		port: "",
		raw,
		facts: [],
		issues: ["شکل لینک باید secret@host:port باشد."]
	});
	const issues = [];
	if (!parsed.host) issues.push("میزبان خالی است.");
	if (!portOk(parsed.port)) issues.push("پورت معتبر نیست.");
	if (!parsed.user) issues.push(`${secretLabel} خالی است.`);
	const security = parsed.query.get("security") || parsed.query.get("tls") || "";
	const network = parsed.query.get("type") || parsed.query.get("net") || "";
	return shareProfile$1({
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
			fact("رمزنگاری", protocol === "VLESS" ? parsed.query.get("encryption") || "none" : "")
		])
	});
}
function parseSs(payload, raw) {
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
			const parsed = userHost(b64decode(body));
			if (!parsed) throw new Error("bad");
			const cut = parsed.user.indexOf(":");
			method = parsed.user.slice(0, cut);
			password = parsed.user.slice(cut + 1);
			host = parsed.host;
			port = parsed.port;
		}
	} catch {
		return shareProfile$1({
			protocol: "Shadowsocks",
			name: name || "Shadowsocks ناخوانا",
			host: "",
			port: "",
			raw,
			facts: [],
			issues: ["لینک Shadowsocks رمزگشایی نشد."]
		});
	}
	const issues = [];
	if (!host) issues.push("میزبان خالی است.");
	if (!portOk(port)) issues.push("پورت معتبر نیست.");
	if (!method || !password) issues.push("روش یا رمز خالی است.");
	return shareProfile$1({
		protocol: "Shadowsocks",
		name,
		host,
		port,
		raw,
		issues,
		facts: facts([fact("روش", method), fact("رمز", password ? shortSecret(password) : "")])
	});
}
function parseSsr(payload, raw) {
	try {
		const [main, query = ""] = b64decode(splitName(payload).body).split("/?");
		const [host, port, proto, method] = main.split(":");
		const params = new URLSearchParams(query);
		const remarks = params.get("remarks") ? b64decode(params.get("remarks") || "") : "";
		const issues = ["SSR قدیمی است و خیلی از کلاینت‌های جدید آن را کنار گذاشته‌اند."];
		if (!host || !portOk(port || "")) issues.push("میزبان یا پورت معتبر نیست.");
		return shareProfile$1({
			protocol: "ShadowsocksR",
			name: remarks,
			host: host || "",
			port: port || "",
			raw,
			issues,
			facts: facts([fact("پروتکل", proto), fact("روش", method)])
		});
	} catch {
		return shareProfile$1({
			protocol: "ShadowsocksR",
			name: "SSR ناخوانا",
			host: "",
			port: "",
			raw,
			facts: [],
			issues: ["لینک SSR رمزگشایی نشد."]
		});
	}
}
function parseShare(link) {
	const match = link.match(/^(vmess|vless|trojan|ss|ssr|hysteria2|hy2|hysteria|tuic):\/\/([\s\S]+)$/i);
	if (!match) return shareProfile$1({
		protocol: "ناشناخته",
		name: "لینک ناخوانا",
		host: "",
		port: "",
		raw: link,
		facts: [],
		issues: ["این خط لینک پروتکل شناخته‌شده نیست."]
	});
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
var WG_KEY = /^[A-Za-z0-9+/]{42,44}={0,2}$/;
function wgSections(text) {
	const map = /* @__PURE__ */ new Map();
	for (const line of text.split(/\r?\n/)) {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith(";") || trimmed.startsWith("[")) continue;
		const eq = trimmed.indexOf("=");
		if (eq < 0) continue;
		map.set(trimmed.slice(0, eq).trim().toLowerCase(), trimmed.slice(eq + 1).trim());
	}
	return map;
}
function parseWireGuard(text) {
	const map = wgSections(text);
	const { host, port } = hostPort(map.get("endpoint") || "");
	const amnezia = [
		"jc",
		"jmin",
		"jmax",
		"s1",
		"s2",
		"h1",
		"h2",
		"h3",
		"h4"
	].some((key) => map.has(key));
	const issues = [];
	const priv = map.get("privatekey") || "";
	const pub = map.get("publickey") || "";
	if (!WG_KEY.test(priv)) issues.push("PrivateKey باید کلید Base64 سی و دو بایتی باشد.");
	if (!WG_KEY.test(pub)) issues.push("PublicKey همتا معتبر نیست.");
	if (!host || !portOk(port)) issues.push("Endpoint باید به شکل host:port باشد.");
	if (!map.get("address")) issues.push("Address اینترفیس خالی است.");
	if (!map.get("allowedips")) issues.push("AllowedIPs خالی است.");
	const nameLine = text.match(/^\s*#\s*name\s*[:=]\s*(.+)$/im);
	return shareProfile$1({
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
			amnezia ? fact("Jc / Jmin / Jmax", [
				map.get("jc"),
				map.get("jmin"),
				map.get("jmax")
			].filter(Boolean).join(" · ")) : null,
			amnezia ? fact("H1–H4", [
				"h1",
				"h2",
				"h3",
				"h4"
			].map((key) => map.get(key) || "—").join(" · ")) : null
		])
	});
}
function parseOpenVpn(text) {
	const remotes = [...text.matchAll(/^\s*remote\s+(\S+)(?:\s+(\d+))?(?:\s+(\S+))?/gim)];
	const proto = text.match(/^\s*proto\s+(\S+)/im)?.[1] || remotes[0]?.[3] || "";
	const dev = text.match(/^\s*dev\s+(\S+)/im)?.[1] || "";
	const cipher = text.match(/^\s*cipher\s+(\S+)/im)?.[1] || "";
	const auth = text.match(/^\s*auth\s+(\S+)/im)?.[1] || "";
	const host = remotes[0]?.[1] || "";
	const port = remotes[0]?.[2] || (proto.includes("udp") ? "1194" : "443");
	const issues = [];
	if (!remotes.length) issues.push("خط remote (میزبان) پیدا نشد.");
	if (host && remotes[0]?.[2] && !portOk(remotes[0][2])) issues.push("پورت remote معتبر نیست.");
	if (!/<ca>/i.test(text) && !/ca\s+\S+/i.test(text)) issues.push("گواهی CA داخل فایل نیست.");
	return shareProfile$1({
		family: "openvpn",
		protocol: "OpenVPN",
		name: text.match(/^\s*#\s*name\s*[:=]\s*(.+)$/im)?.[1]?.trim() || "",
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
			fact("کاربر/رمز", /auth-user-pass/i.test(text) ? "فایل درخواست ورود دارد" : "")
		])
	});
}
var KEY_ALIAS = {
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
	شناسه: "ipsecId"
};
function keyed(text) {
	const out = {};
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
function parseL2tp(text, fields) {
	const issues = [];
	if (!fields.server) issues.push("سرور خالی است.");
	if (!fields.username) issues.push("نام کاربری خالی است.");
	if (!fields.password) issues.push("رمز خالی است.");
	if (!fields.psk) issues.push("کلید پیش‌اشتراکی IPsec خالی است.");
	return shareProfile$1({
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
			fact("شناسه IPsec", fields.ipsecId || "خالی")
		])
	});
}
function parseCisco(text, fields) {
	const issues = [];
	const server = (fields.server || "").replace(/^https?:\/\//, "").replace(/\/$/, "");
	if (!server) issues.push("آدرس سرور خالی است.");
	if (!fields.username) issues.push("نام کاربری خالی است. موقع وصل شدن هم می‌توانی واردش کنی.");
	const client = (fields.client || "anyconnect").toLowerCase();
	return shareProfile$1({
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
			fact("کلاینت", client.includes("open") ? "OpenConnect" : "Cisco Secure Client")
		])
	});
}
function looksOpenVpn(text) {
	return /<ca>/i.test(text) || /^\s*remote\s+\S+/im.test(text) || /^\s*client\s*$/im.test(text);
}
function looksKeyedVpn(text) {
	const fields = keyed(text);
	return Boolean(fields.server);
}
function parseBundle(input) {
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
	if (/^\s*proxies\s*:/m.test(text) || /^\s*proxy-groups\s*:/m.test(text)) return [shareProfile$1({
		protocol: "Clash",
		name: "فایل کلش",
		host: "",
		port: "",
		raw: text,
		facts: [],
		issues: ["این فایل کلش/متاست. لینک vless یا vmess یا فایل کانفیگ را جدا بچسبان."]
	})];
	let body = text;
	if (!body.includes("://") && !body.includes("\n") && body.length > 24) try {
		const decoded = b64decode(body);
		if (decoded.includes("://")) body = decoded;
	} catch {}
	const links = shareLinks(body);
	if (links.length) return links.map((link) => parseShare(link.trim()));
	return [shareProfile$1({
		protocol: "ناشناخته",
		name: "خوانده نشد",
		host: "",
		port: "",
		raw: text.slice(0, 4e3),
		facts: [],
		issues: ["نه لینک وی‌تو‌ری بود، نه فایل وایرگارد یا اوپن‌وی‌پی‌ان، نه فرم L2TP/سیسکو."]
	})];
}
function buildL2tp(input) {
	const [parsed] = parseBundle([
		"# navand l2tp",
		input.name ? `# name: ${input.name}` : "",
		`server: ${input.server.trim()}`,
		`username: ${input.username.trim()}`,
		`password: ${input.password}`,
		`psk: ${input.psk}`,
		`ipsec-id: ${input.ipsecId.trim()}`
	].filter(Boolean).join("\n"));
	if (input.name.trim()) parsed.name = input.name.trim();
	return parsed;
}
function buildCisco(input) {
	const [parsed] = parseBundle([
		"# navand cisco",
		input.name ? `# name: ${input.name}` : "",
		`server: ${input.server.trim()}`,
		`username: ${input.username.trim()}`,
		`password: ${input.password}`,
		`group: ${input.group.trim()}`,
		`client: ${input.client}`
	].filter(Boolean).join("\n"));
	if (input.name.trim()) parsed.name = input.name.trim();
	return parsed;
}
function fileNameFor(item) {
	const base = (item.name || item.protocol).replace(/[^\w\u0600-\u06FF.-]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "navand";
	if (item.family === "wireguard" || item.family === "amnezia") return `${base}.conf`;
	if (item.family === "openvpn") return `${base}.ovpn`;
	return `${base}.txt`;
}
var SAMPLES = [
	{
		label: "نمونهٔ VLESS",
		text: "vless://123e4567-e89b-12d3-a456-426614174000@example.com:443?encryption=none&security=tls&sni=example.com&type=ws&path=%2Fnavand#نمونه-VLESS"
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
PersistentKeepalive = 25`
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
AllowedIPs = 0.0.0.0/0, ::/0`
	}
];
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var fetchSubscription = createServerFn({ method: "POST" }).validator((input) => ({ url: String(input?.url ?? "") })).handler(createSsrRpc("e8773587109c72bdd5846798d0e98e3a9f0ea0cd57d62ab9d98323912a50991c"));
var PRESETS = [
	{
		id: "mes",
		name: "مس",
		bg: "#14110e",
		surface: "#221c17",
		surface2: "#2d261f",
		fg: "#f3ebdd",
		muted: "#b3a89a",
		border: "#3d342c",
		primary: "#c46a3a",
		primaryFg: "#1a120c",
		light: false
	},
	{
		id: "yashm",
		name: "یشم",
		bg: "#101614",
		surface: "#18211d",
		surface2: "#22302a",
		fg: "#e7f2ea",
		muted: "#9bb0a4",
		border: "#31443b",
		primary: "#3e9a72",
		primaryFg: "#062117",
		light: false
	},
	{
		id: "gach",
		name: "گچ",
		bg: "#f4efe6",
		surface: "#fffaf3",
		surface2: "#efe6d8",
		fg: "#1c1612",
		muted: "#6e6256",
		border: "#e0d3c2",
		primary: "#9a4e24",
		primaryFg: "#fffaf3",
		light: true
	},
	{
		id: "anar",
		name: "انار",
		bg: "#160e10",
		surface: "#241618",
		surface2: "#321e22",
		fg: "#f8ecec",
		muted: "#c2a4a6",
		border: "#4a3034",
		primary: "#d4536a",
		primaryFg: "#2a0c12",
		light: false
	},
	{
		id: "shir",
		name: "شیره‌شب",
		bg: "#12141a",
		surface: "#1b1f2a",
		surface2: "#262b39",
		fg: "#e8eaf2",
		muted: "#a3abbd",
		border: "#363c4e",
		primary: "#d7a15a",
		primaryFg: "#1c1408",
		light: false
	}
];
function paletteFromHue(hue) {
	return {
		id: "custom",
		name: "سفارشی",
		bg: "#12110f",
		surface: "#1c1a17",
		surface2: "#2a2622",
		fg: "#f4efe6",
		muted: "#b3a89a",
		border: "#3a342c",
		primary: `hsl(${(Math.round(hue) % 360 + 360) % 360} 58% 56%)`,
		primaryFg: "#1a120c",
		light: false
	};
}
function resolvePalette(themeId, hue) {
	if (themeId === "custom") return paletteFromHue(hue);
	return PRESETS.find((item) => item.id === themeId) ?? PRESETS[0];
}
function applyPalette(palette) {
	const root = document.documentElement;
	const pairs = [
		["--color-bg", palette.bg],
		["--color-surface", palette.surface],
		["--color-surface-2", palette.surface2],
		["--color-fg", palette.fg],
		["--color-muted", palette.muted],
		["--color-border", palette.border],
		["--color-primary", palette.primary],
		["--color-primary-fg", palette.primaryFg]
	];
	for (const [key, value] of pairs) root.style.setProperty(key, value);
	root.style.colorScheme = palette.light ? "light" : "dark";
	const meta = document.querySelector("meta[name=\"theme-color\"]");
	if (meta) meta.setAttribute("content", palette.bg);
}
var useVault = create()(persist((set, get) => ({
	profiles: [],
	themeId: "mes",
	hue: 22,
	add: (items) => {
		const have = new Set(get().profiles.map((item) => item.raw));
		const fresh = items.filter((item) => item.raw && !have.has(item.raw));
		if (!fresh.length) return 0;
		set({ profiles: [...fresh, ...get().profiles] });
		return fresh.length;
	},
	remove: (id) => set({ profiles: get().profiles.filter((item) => item.id !== id) }),
	rename: (id, name) => set({ profiles: get().profiles.map((item) => item.id === id ? {
		...item,
		name: name.trim() || item.name
	} : item) }),
	setTheme: (themeId) => set({ themeId }),
	setHue: (hue) => set({
		hue,
		themeId: "custom"
	})
}), {
	name: "navand-vault-v1",
	version: 1,
	partialize: (state) => ({
		profiles: state.profiles,
		themeId: state.themeId,
		hue: state.hue
	})
}));
function useHydrated() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const finish = () => setReady(true);
		if (useVault.persist.hasHydrated()) finish();
		return useVault.persist.onFinishHydration(finish);
	}, []);
	return ready;
}
function useApplyTheme() {
	const themeId = useVault((s) => s.themeId);
	const hue = useVault((s) => s.hue);
	const ready = useHydrated();
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		applyPalette(resolvePalette(themeId, hue));
	}, [
		ready,
		themeId,
		hue
	]);
}
var FAMILIES = [
	{
		id: "v2ray",
		label: "وی‌تو‌ری",
		hint: "VLESS · VMess · Trojan · SS"
	},
	{
		id: "wireguard",
		label: "وایرگارد",
		hint: "WireGuard"
	},
	{
		id: "amnezia",
		label: "آمنزیا",
		hint: "AmneziaWG"
	},
	{
		id: "openvpn",
		label: "اوپن‌وی‌پی‌ان",
		hint: "OpenVPN"
	},
	{
		id: "l2tp",
		label: "ال‌تو‌تی‌پی",
		hint: "L2TP / IPsec"
	},
	{
		id: "cisco",
		label: "سیسکو",
		hint: "AnyConnect"
	}
];
var ICONS = {
	v2ray: Waypoints,
	wireguard: Shield,
	amnezia: Hexagon,
	openvpn: KeyRound,
	l2tp: Cable,
	cisco: Building2
};
var VIEWS = [
	{
		id: "vault",
		label: "پوشه",
		icon: Layers
	},
	{
		id: "add",
		label: "افزودن",
		icon: Plus
	},
	{
		id: "guide",
		label: "آموزش",
		icon: BookOpen
	},
	{
		id: "look",
		label: "رنگ",
		icon: Paintbrush
	}
];
function faNum(value) {
	return new Intl.NumberFormat("fa-IR").format(value);
}
async function copyText(value) {
	await navigator.clipboard.writeText(value);
	toast.success("کپی شد");
}
function downloadText(name, value) {
	const blob = new Blob([value], { type: "text/plain;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	URL.revokeObjectURL(url);
}
function NavandApp() {
	const ready = useHydrated();
	useApplyTheme();
	const profiles = useVault((s) => s.profiles);
	const add = useVault((s) => s.add);
	const remove = useVault((s) => s.remove);
	const rename = useVault((s) => s.rename);
	const themeId = useVault((s) => s.themeId);
	const hue = useVault((s) => s.hue);
	const setTheme = useVault((s) => s.setTheme);
	const setHue = useVault((s) => s.setHue);
	const [view, setView] = (0, import_react.useState)("vault");
	const [family, setFamily] = (0, import_react.useState)("v2ray");
	const [query, setQuery] = (0, import_react.useState)("");
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const visible = profiles.filter((item) => {
		if (item.family !== family) return false;
		return `${item.name} ${item.endpoint} ${item.protocol}`.toLowerCase().includes(query.trim().toLowerCase());
	});
	const open = profiles.find((item) => item.id === openId) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "fixed inset-x-0 bottom-0 z-30 order-2 border-t border-border bg-surface md:static md:inset-auto md:z-auto md:order-1 md:min-h-screen md:border-t-0 md:border-l",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden items-center gap-3 px-5 py-6 md:flex",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "diamond",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold tracking-widest text-muted",
						children: "NAVAND"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-extrabold leading-none",
						children: "نوند"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "dock-pad grid grid-cols-4 gap-1 px-2 py-2 md:flex md:flex-col md:px-3",
					"aria-label": "بخش‌ها",
					children: VIEWS.map((item) => {
						const Icon = item.icon;
						const on = view === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: cn("flex min-h-12 flex-col items-center justify-center gap-1 rounded-md text-xs font-bold md:min-h-11 md:flex-row md:justify-start md:px-3 md:text-sm", on ? "bg-primary text-primary-fg" : "text-muted"),
							onClick: () => setView(item.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-5",
								"aria-hidden": "true"
							}), item.label]
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "order-1 flex min-w-0 flex-1 flex-col gap-5 px-4 pt-5 pb-28 md:order-2 md:px-8 md:py-8 md:pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "rise flex items-end justify-between gap-3 md:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "diamond",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-widest text-muted",
								children: "NAVAND"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-3xl font-extrabold leading-none",
								children: "نوند"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: ready ? `${faNum(profiles.length)} کانفیگ` : "…"
						})]
					}),
					view === "vault" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vault, {
						ready,
						family,
						setFamily,
						query,
						setQuery,
						profiles,
						visible,
						onOpen: setOpenId,
						onAdd: () => setView("add")
					}) : null,
					view === "add" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddPane, { onSaved: (items) => {
						const count = add(items);
						if (!count) {
							toast("این‌ها را قبلاً ذخیره کرده بودی");
							return;
						}
						setFamily(items[0].family);
						setView("vault");
						setOpenId(items[0].id);
						toast.success(`${faNum(count)} کانفیگ به پوشه اضافه شد`);
					} }) : null,
					view === "guide" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuidePane, {}) : null,
					view === "look" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LookPane, {
						themeId,
						hue,
						setTheme,
						setHue
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileSheet, {
				profile: open,
				onClose: () => setOpenId(null),
				onRemove: (id) => {
					remove(id);
					setOpenId(null);
				},
				onRename: rename
			})
		]
	});
}
function Vault({ ready, family, setFamily, query, setQuery, profiles, visible, onOpen, onAdd }) {
	const current = FAMILIES.find((item) => item.id === family);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rise rise-2 hidden md:block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-extrabold",
					children: "پوشهٔ کانفیگ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "هر پروتکل تب خودش را دارد. کانفیگ سالم را برای برنامهٔ همان پروتکل می‌فرستی."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rise rise-2 grid grid-cols-3 gap-2",
				role: "tablist",
				"aria-label": "پروتکل‌ها",
				children: FAMILIES.map((item) => {
					const Icon = ICONS[item.id];
					const on = item.id === family;
					const count = profiles.filter((profile) => profile.family === item.id).length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": on,
						className: cn("flex min-h-16 flex-col items-start justify-between rounded-lg border px-3 py-2 text-right transition-colors", on ? "border-primary bg-surface-2" : "border-border bg-surface"),
						onClick: () => setFamily(item.id),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: cn("size-4", on ? "text-primary" : "text-muted"),
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 block text-sm font-extrabold",
								children: item.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted",
								children: ready ? faNum(count) : "…"
							})
						]
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "جستجو"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (event) => setQuery(event.target.value),
					placeholder: `جستجو در ${current.label}`,
					className: "min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm outline-none"
				})]
			}),
			!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-lg border border-border bg-surface px-4 py-6 text-sm text-muted",
				children: "پوشه دارد باز می‌شود…"
			}) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-dashed border-border px-4 py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-bold",
						children: [
							"در ",
							current.label,
							" چیزی نیست"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [current.hint, ". کانفیگ واقعی را بچسبان تا ساختارش بررسی شود."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg",
						onClick: onAdd,
						children: "افزودن کانفیگ"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: visible.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rise",
					style: { animationDelay: `${Math.min(index, 6) * 40}ms` },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex w-full items-center gap-3 rounded-lg border border-border bg-surface px-3 py-3 text-right",
						onClick: () => onOpen(item.id),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2.5 shrink-0 rounded-full", item.issues.length ? "border border-muted" : "bg-primary") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate font-bold",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block truncate font-mono text-xs text-muted",
								dir: "ltr",
								children: [
									item.protocol,
									" · ",
									item.endpoint
								]
							})]
						})]
					})
				}, item.id))
			})
		]
	});
}
function AddPane({ onSaved }) {
	const [mode, setMode] = (0, import_react.useState)("text");
	const [text, setText] = (0, import_react.useState)("");
	const [sub, setSub] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)("");
	const [preview, setPreview] = (0, import_react.useState)([]);
	const [camera, setCamera] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		server: "",
		username: "",
		password: "",
		psk: "",
		ipsecId: "",
		group: "",
		client: "anyconnect"
	});
	function stage(items) {
		setPreview(items);
		const bad = items.filter((item) => item.issues.length).length;
		setNote(bad ? `${faNum(items.length)} تا خوانده شد، ${faNum(bad)} تا ناقص است.` : `${faNum(items.length)} تا سالم خوانده شد.`);
	}
	function readText(value) {
		const items = parseBundle(value);
		if (!items.length) {
			setPreview([]);
			setNote("متنی برای خواندن نیست.");
			return;
		}
		stage(items);
	}
	async function loadSub() {
		setBusy(true);
		setNote("");
		try {
			const result = await fetchSubscription({ data: { url: sub } });
			if (!result.ok) {
				setNote(result.error);
				return;
			}
			readText(result.body);
		} catch {
			setNote("گرفتن اشتراک ممکن نشد.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rise",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-extrabold",
					children: "افزودن"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "لینک، اشتراک، فایل conf یا ovpn، یا فرم L2TP و سیسکو."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					["text", "متن و فایل"],
					["l2tp", "فرم L2TP"],
					["cisco", "فرم سیسکو"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: cn("min-h-11 rounded-md border px-2 text-sm font-bold", mode === id ? "border-primary bg-primary text-primary-fg" : "border-border bg-surface"),
					onClick: () => {
						setMode(id);
						setPreview([]);
						setNote("");
					},
					children: label
				}, id))
			}),
			mode === "text" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: text,
					onChange: (event) => setText(event.target.value),
					placeholder: "vless://  یا vmess://  یا فایل وایرگارد را اینجا بچسبان",
					className: "min-h-40 w-full rounded-lg border border-border bg-surface p-3 font-mono text-sm outline-none",
					dir: "ltr"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg",
							onClick: () => readText(text),
							children: "خواندن"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border bg-surface px-4 text-sm font-bold",
							onClick: () => fileRef.current?.click(),
							children: "فایل"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border bg-surface px-4 text-sm font-bold",
							onClick: () => setCamera(true),
							children: "دوربین QR"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileRef,
					type: "file",
					accept: ".conf,.ovpn,.txt,.vpn,text/plain,image/*",
					className: "hidden",
					onChange: async (event) => {
						const file = event.target.files?.[0];
						event.target.value = "";
						if (!file) return;
						if (file.type.startsWith("image/")) {
							const value = await decodeQrFile(file);
							if (!value) {
								setNote("در این تصویر QR خوانا نبود.");
								return;
							}
							setText(value);
							readText(value);
							return;
						}
						const value = await file.text();
						setText(value);
						readText(value);
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: SAMPLES.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-3 text-xs font-bold text-muted",
						onClick: () => {
							setText(sample.text);
							readText(sample.text);
						},
						children: sample.label
					}, sample.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-border bg-surface p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-bold",
							children: "اشتراک"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: "آدرس http ساب را بده تا لینک‌های داخلش جدا شوند."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-col gap-2 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: sub,
								onChange: (event) => setSub(event.target.value),
								placeholder: "https://",
								className: "min-h-11 w-full rounded-md border border-border bg-bg px-3 font-mono text-sm outline-none",
								dir: "ltr"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 shrink-0 rounded-md bg-surface-2 px-4 text-sm font-bold",
								disabled: busy,
								onClick: loadSub,
								children: busy ? "در حال گرفتن" : "گرفتن"
							})]
						})
					]
				}),
				camera ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCamera, {
					onClose: () => setCamera(false),
					onText: (value) => {
						setCamera(false);
						setText(value);
						readText(value);
					}
				}) : null
			] }) : null,
			mode !== "text" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "grid gap-3",
				onSubmit: (event) => {
					event.preventDefault();
					stage([mode === "l2tp" ? buildL2tp(form) : buildCisco(form)]);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "نام دلخواه",
						value: form.name,
						onChange: (name) => setForm({
							...form,
							name
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "سرور",
						value: form.server,
						onChange: (server) => setForm({
							...form,
							server
						}),
						ltr: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "نام کاربری",
						value: form.username,
						onChange: (username) => setForm({
							...form,
							username
						}),
						ltr: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "رمز",
						value: form.password,
						onChange: (password) => setForm({
							...form,
							password
						}),
						ltr: true,
						secret: true
					}),
					mode === "l2tp" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "کلید IPsec",
						value: form.psk,
						onChange: (psk) => setForm({
							...form,
							psk
						}),
						ltr: true,
						secret: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "شناسه IPsec، اگر لازم است",
						value: form.ipsecId,
						onChange: (ipsecId) => setForm({
							...form,
							ipsecId
						}),
						ltr: true
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "گروه",
						value: form.group,
						onChange: (group) => setForm({
							...form,
							group
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-bold",
						children: ["کلاینت", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: form.client,
							onChange: (event) => setForm({
								...form,
								client: event.target.value
							}),
							className: "mt-1 min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm font-normal",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "anyconnect",
								children: "Cisco Secure Client"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "openconnect",
								children: "OpenConnect"
							})]
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg",
						children: "بررسی فرم"
					})
				]
			}) : null,
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: note
			}) : null,
			preview.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					preview.slice(0, 8).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-lg border border-border bg-surface px-3 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: item.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs text-muted",
								dir: "ltr",
								children: [
									item.protocol,
									" · ",
									item.endpoint
								]
							}),
							item.issues[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted",
								children: item.issues[0]
							}) : null
						]
					}, item.raw.slice(0, 80) + item.protocol)),
					preview.length > 8 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: [
							"و ",
							faNum(preview.length - 8),
							" تای دیگر"
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg",
						onClick: () => onSaved(preview),
						children: "ذخیره در پوشه"
					})
				]
			}) : null
		]
	});
}
function Field({ label, value, onChange, ltr, secret }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm font-bold",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value,
			type: secret ? "password" : "text",
			onChange: (event) => onChange(event.target.value),
			className: "mt-1 min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm font-normal outline-none",
			dir: ltr ? "ltr" : void 0,
			autoComplete: "off"
		})]
	});
}
function GuidePane() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rise",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-extrabold",
				children: "آموزش نصب"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "اول خود نوند، بعد موتور هر پروتکل روی اندروید."
			})]
		}), GUIDES.map((guide) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "rounded-lg border border-border bg-surface",
			open: guide.id === "app",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
				className: "min-h-12 cursor-pointer list-none px-4 py-3 font-extrabold",
				children: guide.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col gap-3 border-t border-border px-4 py-4",
				children: guide.steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3 text-sm text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-extrabold text-primary",
						children: faNum(index + 1)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
				}, step))
			})]
		}, guide.id))]
	});
}
function LookPane({ themeId, hue, setTheme, setHue }) {
	const custom = resolvePalette("custom", hue);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rise",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-extrabold",
				children: "رنگ"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "یکی از جوهرها، یا فام خودت. روی همین دستگاه می‌ماند."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-2",
			children: [PRESETS.map((palette) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: cn("flex min-h-16 items-center justify-between rounded-lg border px-3", themeId === palette.id ? "border-primary" : "border-border"),
				onClick: () => setTheme(palette.id),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-extrabold",
					children: palette.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swatch, { color: palette.bg }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swatch, { color: palette.surface }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swatch, { color: palette.primary }),
						themeId === palette.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							className: "size-4 text-primary",
							"aria-hidden": "true"
						}) : null
					]
				})]
			}, palette.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("rounded-lg border px-3 py-3", themeId === "custom" ? "border-primary" : "border-border"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-extrabold",
						children: "فام سفارشی"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swatch, { color: custom.bg }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swatch, { color: custom.primary })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 0,
					max: 360,
					value: hue,
					"aria-label": "فام رنگ",
					className: "hue mt-3 w-full",
					onChange: (event) => setHue(Number(event.target.value))
				})]
			})]
		})]
	});
}
function Swatch({ color }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "size-5 rounded-full border border-border",
		style: { background: color }
	});
}
function ProfileSheet({ profile, onClose, onRemove, onRename }) {
	const [current, setCurrent] = (0, import_react.useState)(profile);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (profile) {
			setCurrent(profile);
			setName(profile.name);
			const id = requestAnimationFrame(() => setOpen(true));
			return () => cancelAnimationFrame(id);
		}
		setOpen(false);
	}, [profile]);
	if (!current) return null;
	const healthy = current.issues.length === 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("fixed inset-0 z-40", open ? "" : "pointer-events-none"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: cn("no-press absolute inset-0 bg-bg/70 transition-opacity duration-200", open ? "opacity-100" : "opacity-0"),
			"aria-label": "بستن",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("sheet absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-t-lg border border-border bg-surface px-4 pt-4", open && "open"),
			onTransitionEnd: () => {
				if (!profile) setCurrent(null);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-primary",
							children: healthy ? "ساختار سالم" : "ناقص"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate font-mono text-xs text-muted",
							dir: "ltr",
							children: [
								current.protocol,
								" · ",
								current.endpoint
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "flex size-11 items-center justify-center rounded-md border border-border",
						onClick: onClose,
						"aria-label": "بستن برگه",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-4",
							"aria-hidden": "true"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm font-bold",
					children: ["نام", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (event) => setName(event.target.value),
						onBlur: () => onRename(current.id, name),
						className: "mt-1 min-h-11 w-full rounded-md border border-border bg-bg px-3 text-sm font-normal outline-none"
					})]
				}),
				current.issues.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-1 text-sm text-muted",
					children: current.issues.map((issue) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: issue }, issue))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "آمادهٔ فرستادن به کلاینت این پروتکل. خود تونل را همان برنامه باز می‌کند."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "grid grid-cols-2 gap-2",
					children: current.facts.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-bg px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted",
							children: item.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "truncate text-sm font-bold",
							dir: "ltr",
							children: item.value
						})]
					}, item.label))
				}),
				current.raw.length <= 1200 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrBlock, { text: current.raw }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "این فایل برای QR بلند است. دانلود یا فرستادن را بزن."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg",
							onClick: () => shareProfile(current),
							children: "فرستادن به برنامه"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-4 text-sm font-bold",
							onClick: () => copyText(current.raw),
							children: "کپی"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md border border-border px-4 text-sm font-bold",
							onClick: () => downloadText(fileNameFor(current), current.raw),
							children: "دانلود"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-md px-4 text-sm font-bold text-muted",
							onClick: () => onRemove(current.id),
							children: "حذف"
						})
					]
				})
			]
		})]
	});
}
async function shareProfile(profile) {
	const name = fileNameFor(profile);
	const file = new File([profile.raw], name, { type: "text/plain" });
	try {
		if (navigator.canShare?.({ files: [file] })) {
			await navigator.share({
				files: [file],
				title: profile.name
			});
			return;
		}
		if (navigator.share) {
			await navigator.share({
				title: profile.name,
				text: profile.raw
			});
			return;
		}
	} catch {
		return;
	}
	await copyText(profile.raw);
}
function QrBlock({ text }) {
	const [url, setUrl] = (0, import_react.useState)("");
	const [fail, setFail] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let live = true;
		const fg = getComputedStyle(document.documentElement).getPropertyValue("--color-fg").trim() || "#14110e";
		const bg = getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim() || "#f4efe6";
		import("../_libs/qrcode.mjs").then((n) => /* @__PURE__ */ __toESM(n.t())).then((mod) => mod.default.toDataURL(text, {
			margin: 1,
			width: 280,
			errorCorrectionLevel: "L",
			color: {
				dark: fg,
				light: bg
			}
		})).then((data) => {
			if (live) setUrl(data);
		}).catch(() => {
			if (live) setFail(true);
		});
		return () => {
			live = false;
		};
	}, [text]);
	if (fail) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs text-muted",
		children: "QR ساخته نشد. کپی را بزن."
	});
	if (!url) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs text-muted",
		children: "ساخت QR…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt: "کد QR کانفیگ",
		className: "mx-auto w-52 rounded-md border border-border"
	});
}
function QrCamera({ onClose, onText }) {
	const videoRef = (0, import_react.useRef)(null);
	const [note, setNote] = (0, import_react.useState)("دوربین را روی QR بگیر.");
	const onTextRef = (0, import_react.useRef)(onText);
	onTextRef.current = onText;
	(0, import_react.useEffect)(() => {
		let stop = false;
		let stream = null;
		let timer = 0;
		const video = videoRef.current;
		const Detector = globalThis.BarcodeDetector;
		(async () => {
			try {
				stream = await navigator.mediaDevices.getUserMedia({
					video: { facingMode: "environment" },
					audio: false
				});
				if (!video || stop) {
					stream?.getTracks().forEach((track) => track.stop());
					return;
				}
				video.srcObject = stream;
				await video.play();
				if (!Detector) {
					setNote("این مرورگر اسکن زنده ندارد. عکس QR را از دکمهٔ فایل بده.");
					return;
				}
				const detector = new Detector({ formats: ["qr_code"] });
				const tick = async () => {
					if (stop || !video) return;
					try {
						const value = (await detector.detect(video)).find((code) => code.rawValue)?.rawValue;
						if (value) {
							onTextRef.current(value);
							return;
						}
					} catch {}
					timer = window.setTimeout(tick, 280);
				};
				timer = window.setTimeout(tick, 280);
			} catch {
				if (!stop) setNote("اجازهٔ دوربین داده نشد.");
			}
		})();
		return () => {
			stop = true;
			window.clearTimeout(timer);
			stream?.getTracks().forEach((track) => track.stop());
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-border bg-bg p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold",
					children: "اسکن QR"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 px-3 text-sm font-bold text-muted",
					onClick: onClose,
					children: "بستن"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				className: "mt-2 aspect-square w-full rounded-md bg-surface object-cover",
				muted: true,
				playsInline: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-muted",
				children: note
			})
		]
	});
}
async function decodeQrFile(file) {
	const bitmap = await createImageBitmap(file);
	const canvas = document.createElement("canvas");
	canvas.width = bitmap.width;
	canvas.height = bitmap.height;
	const ctx = canvas.getContext("2d");
	if (!ctx) return "";
	ctx.drawImage(bitmap, 0, 0);
	const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
	const jsQR = (await import("../_libs/jsqr.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))).default;
	return jsQR(image.data, image.width, image.height)?.data || "";
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavandApp, {});
}
//#endregion
export { Home as component };
