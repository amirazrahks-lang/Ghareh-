import { quote, type Effect } from "@/lib/engine";
import { payCall, panelCall } from "@/lib/remote";
import { useShop } from "@/lib/store";
import type { Issued, Order, PayMethod, Plan, TgUser } from "@/lib/types";

function demoIssue(host: string, port: number, title: string, telegramId: number, days: number): Issued {
  const uuid = crypto.randomUUID();
  const subId = uuid.replace(/-/g, "").slice(0, 16);
  const email = `km${telegramId}-${subId.slice(0, 6)}`;
  const safeHost = host || "de.example.com";
  return {
    email,
    uuid,
    subId,
    protocol: "vless",
    live: false,
    expiresAt: new Date(Date.now() + days * 86400000).toISOString(),
    subLink: `https://${safeHost}/sub/${subId}`,
    configLink: `vless://${uuid}@${safeHost}:${port}?type=tcp&security=reality&encryption=none&fp=chrome&sni=www.example.com&pbk=DEMO_PUBLIC_KEY&sid=ab12cd34&flow=xtls-rprx-vision#${encodeURIComponent(title)}`,
  };
}

export async function issueFor(opts: {
  userId: string;
  planId: string;
  method: PayMethod;
  amount: number;
  chargeWallet: boolean;
  orderId?: string;
  note?: string;
  gatewayRef?: string;
  payUrl?: string;
}) {
  const shop = useShop.getState();
  const user = shop.users.find((u) => u.id === opts.userId);
  if (!user) {
    useShop.getState().apply({ type: "say", text: "کاربر پیدا نشد." });
    return false;
  }
  const trial = opts.planId === "trial";
  const plan = trial ? undefined : shop.plans.find((p) => p.id === opts.planId);
  if (!trial && !plan) {
    useShop.getState().apply({ type: "say", text: "پلن پیدا نشد." });
    return false;
  }
  const panel = shop.panels.find((p) => p.id === (plan?.panelId ?? shop.panels[0]?.id));
  if (!panel) {
    useShop.getState().apply({ type: "say", text: "پنلی تنظیم نشده." });
    return false;
  }
  const volumeGb = trial ? shop.bot.trialGb : plan!.volumeGb;
  const days = trial ? shop.bot.trialDays : plan!.days;
  const limitIp = trial ? 1 : plan!.limitIp;
  const inbound = panel.inbounds.find((i) => i.id === plan?.inboundId) ?? panel.inbounds[0];
  const title = trial ? "تست رایگان" : plan!.title;
  let issued: Issued;
  if (!panel.baseUrl.trim()) {
    issued = demoIssue(panel.publicHost, inbound?.port || 443, title, user.telegramId, days);
    issued.protocol = inbound?.protocol || "vless";
  } else {
    if (!inbound) {
      useShop.getState().apply({
        type: "say",
        text: "اینباندی نداریم. در پنل‌ها «تست اتصال» را بزن و بعد روی پلن، اینباند را انتخاب کن.",
      });
      return false;
    }
    const uuid = crypto.randomUUID();
    const subId = uuid.replace(/-/g, "").slice(0, 16);
    const email = `km${user.telegramId}-${subId.slice(0, 6)}`;
    const totalBytes = !panel.bytesQuota || volumeGb <= 0 ? volumeGb : Math.round(volumeGb * 1024 * 1024 * 1024);
    const res = await panelCall({
      data: {
        op: "addClient",
        kind: panel.kind,
        baseUrl: panel.baseUrl,
        basePath: panel.basePath,
        username: panel.username,
        password: panel.password,
        inboundId: inbound.id,
        protocol: inbound.protocol,
        email,
        secret: uuid,
        subId,
        totalBytes: volumeGb <= 0 ? 0 : totalBytes,
        expiryTime: Date.now() + days * 86400000,
        limitIp,
        tgId: String(user.telegramId),
        publicHost: panel.publicHost,
        subBase: panel.subBase,
      },
    });
    if (!res.ok || res.op !== "addClient") {
      useShop.getState().apply({ type: "say", text: `صدور روی پنل انجام نشد. ${res.ok ? "" : res.error}`.trim() });
      return false;
    }
    issued = {
      email,
      uuid,
      subId,
      configLink: res.configLink,
      subLink: res.subLink,
      protocol: res.protocol || inbound.protocol,
      live: true,
      expiresAt: new Date(Date.now() + days * 86400000).toISOString(),
    };
  }
  useShop.getState().apply({
    type: "fulfill",
    orderId: opts.orderId ?? "",
    userId: user.id,
    planId: trial ? "trial" : plan!.id,
    planTitle: title,
    panelId: panel.id,
    method: opts.method,
    amount: opts.amount,
    chargeWallet: opts.chargeWallet,
    volumeGb,
    limitIp,
    issued,
    note: opts.note ?? "",
    gatewayRef: opts.gatewayRef ?? "",
    payUrl: opts.payUrl ?? "",
  });
  return true;
}

async function startGateway(effect: Extract<Effect, { type: "gateway" }>, user: TgUser, plan: Plan) {
  const shop = useShop.getState();
  const amount = quote(plan, effect.pct);
  const gw = effect.gateway === "zarinpal" ? shop.gateways.zarinpal : shop.gateways.idpay;
  const merchant = effect.gateway === "zarinpal" ? shop.gateways.zarinpal.merchantId : shop.gateways.idpay.apiKey;
  const orderId = `KM-${2400 + shop.orders.length}`;
  const callbackUrl = `${window.location.origin}/pay/back?order=${encodeURIComponent(orderId)}`;
  const res = await payCall({
    data: {
      op: "request",
      gateway: effect.gateway,
      merchant,
      sandbox: gw.sandbox,
      amountToman: amount,
      description: `خرید ${plan.title}`,
      callbackUrl,
      orderId,
    },
  });
  if (!res.ok || res.op !== "request") {
    useShop.getState().apply({ type: "say", text: `درگاه: ${res.ok ? "پاسخ نامعتبر" : res.error}` });
    return;
  }
  const order: Order = {
    id: orderId,
    userId: user.id,
    userName: user.name,
    planId: plan.id,
    planTitle: plan.title,
    amount,
    method: effect.gateway,
    status: "pending",
    createdAt: new Date().toISOString(),
    note: effect.pct ? `تخفیف ${effect.pct}٪` : "",
    gatewayRef: res.ref,
    payUrl: res.url,
  };
  useShop.getState().apply({
    type: "place",
    order,
    text: `لینک پرداخت آماده است.\nمبلغ: ${amount.toLocaleString("fa-IR")} تومان\nسفارش: ${orderId}\nبعد از پرداخت برمی‌گردی و سرویس صادر می‌شود.`,
    buttons: [
      [{ text: "رفتن به درگاه", style: "success", kind: "url", data: res.url }],
      [{ text: "انصراف", style: "danger", kind: "callback", data: "menu" }],
    ],
  });
}

export async function runEffect(effect: Effect | undefined) {
  if (!effect) return;
  const shop = useShop.getState();
  const user = shop.users.find((u) => u.id === shop.simUserId);
  if (!user) return;
  try {
    if (effect.type === "trial") {
      await issueFor({ userId: user.id, planId: "trial", method: "trial", amount: 0, chargeWallet: false });
      return;
    }
    const plan = shop.plans.find((p) => p.id === effect.planId);
    if (!plan) {
      useShop.getState().apply({ type: "say", text: "پلن پیدا نشد." });
      return;
    }
    if (effect.type === "issue") {
      await issueFor({
        userId: user.id,
        planId: plan.id,
        method: effect.method,
        amount: quote(plan, effect.pct),
        chargeWallet: effect.chargeWallet,
        note: effect.pct ? `تخفیف ${effect.pct}٪` : "",
      });
      return;
    }
    await startGateway(effect, user, plan);
  } catch {
    useShop.getState().apply({ type: "say", text: "یک خطای غیرمنتظره پیش آمد. دوباره تلاش کن." });
  }
}

const locks = new Set<string>();

export function once(key: string) {
  if (locks.has(key)) return false;
  locks.add(key);
  return true;
}

export function release(key: string) {
  locks.delete(key);
}
