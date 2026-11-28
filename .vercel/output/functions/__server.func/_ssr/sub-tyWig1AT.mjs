import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sub-tyWig1AT.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var fetchSubscription_createServerFn_handler = createServerRpc({
	id: "e8773587109c72bdd5846798d0e98e3a9f0ea0cd57d62ab9d98323912a50991c",
	name: "fetchSubscription",
	filename: "src/lib/navand/sub.ts"
}, (opts) => fetchSubscription.__executeServer(opts));
var fetchSubscription = createServerFn({ method: "POST" }).validator((input) => ({ url: String(input?.url ?? "") })).handler(fetchSubscription_createServerFn_handler, async ({ data }) => {
	const url = data.url.trim();
	if (!/^https?:\/\//i.test(url)) return {
		ok: false,
		error: "آدرس باید با http یا https شروع شود."
	};
	if (url.length > 2e3) return {
		ok: false,
		error: "آدرس خیلی بلند است."
	};
	const { loadSubscription } = await import("./sub.server-Deg4Iyfh.mjs");
	return loadSubscription(url);
});
//#endregion
export { fetchSubscription_createServerFn_handler };
