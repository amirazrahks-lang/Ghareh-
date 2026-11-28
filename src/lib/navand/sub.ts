import { createServerFn } from "@tanstack/react-start";

export const fetchSubscription = createServerFn({ method: "POST" })
  .validator((input: { url: string }) => ({ url: String(input?.url ?? "") }))
  .handler(async ({ data }) => {
    const url = data.url.trim();
    if (!/^https?:\/\//i.test(url)) return { ok: false as const, error: "آدرس باید با http یا https شروع شود." };
    if (url.length > 2000) return { ok: false as const, error: "آدرس خیلی بلند است." };
    const { loadSubscription } = await import("./sub.server");
    return loadSubscription(url);
  });
