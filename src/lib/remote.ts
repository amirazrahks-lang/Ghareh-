import { createServerFn } from "@tanstack/react-start";
import type { PanelRequest } from "@/lib/panel.server";
import type { PayRequest } from "@/lib/pay.server";
import type { TelegramRequest } from "@/lib/telegram.server";

export const panelCall = createServerFn({ method: "POST" })
  .validator((input: PanelRequest) => input)
  .handler(async ({ data }) => {
    const { runPanel } = await import("./panel.server");
    return runPanel(data);
  });

export const telegramCall = createServerFn({ method: "POST" })
  .validator((input: TelegramRequest) => input)
  .handler(async ({ data }) => {
    const { runTelegram } = await import("./telegram.server");
    return runTelegram(data);
  });

export const payCall = createServerFn({ method: "POST" })
  .validator((input: PayRequest) => input)
  .handler(async ({ data }) => {
    const { runPay } = await import("./pay.server");
    return runPay(data);
  });
