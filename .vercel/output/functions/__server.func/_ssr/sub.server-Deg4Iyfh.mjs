//#region node_modules/.nitro/vite/services/ssr/assets/sub.server-Deg4Iyfh.js
var BLOCKED = /* @__PURE__ */ new Set([
	"localhost",
	"metadata.google.internal",
	"metadata.google"
]);
function blockedHostname(host) {
	const h = host.trim().toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
	if (!h || BLOCKED.has(h) || h.endsWith(".local") || h.endsWith(".localhost") || h.endsWith(".internal")) return true;
	if (h.includes(":")) return h === "::1" || h.startsWith("fe80:") || h.startsWith("fc") || h.startsWith("fd");
	const match = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	if (!match) return false;
	const n = match.slice(1).map(Number);
	if (n.some((part) => part > 255)) return true;
	const [a, b] = n;
	if (a === 0 || a === 10 || a === 127) return true;
	if (a === 169 && b === 254) return true;
	if (a === 172 && b >= 16 && b <= 31) return true;
	if (a === 192 && b === 168) return true;
	if (a === 100 && b >= 64 && b <= 127) return true;
	return false;
}
async function loadSubscription(raw) {
	let current = raw.trim();
	for (let hop = 0; hop < 3; hop += 1) {
		let url;
		try {
			url = new URL(current);
		} catch {
			return {
				ok: false,
				error: "آدرس معتبر نیست."
			};
		}
		if (url.protocol !== "http:" && url.protocol !== "https:") return {
			ok: false,
			error: "فقط http و https."
		};
		if (url.username || url.password) return {
			ok: false,
			error: "نام کاربری را داخل آدرس نگذار."
		};
		if (blockedHostname(url.hostname)) return {
			ok: false,
			error: "آدرس داخلی گرفته نمی‌شود."
		};
		try {
			const res = await fetch(url, {
				method: "GET",
				redirect: "manual",
				signal: AbortSignal.timeout(12e3),
				headers: { "user-agent": "Navand/1.0" }
			});
			if (res.status >= 300 && res.status < 400) {
				const loc = res.headers.get("location");
				if (!loc) return {
					ok: false,
					error: "اشتراک جابه‌جا شد ولی مقصد نداشت."
				};
				current = new URL(loc, url).toString();
				continue;
			}
			if (!res.ok) return {
				ok: false,
				error: "سرور اشتراک پاسخ سالم نداد."
			};
			const text = (await res.text()).slice(0, 5e5);
			if (!text.trim()) return {
				ok: false,
				error: "اشتراک خالی بود."
			};
			return {
				ok: true,
				body: text
			};
		} catch {
			return {
				ok: false,
				error: "به سرور اشتراک نرسیدم."
			};
		}
	}
	return {
		ok: false,
		error: "اشتراک بیش از حد جابه‌جا شد."
	};
}
//#endregion
export { loadSubscription };
