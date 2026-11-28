import { cardGroups, toman, usdtLabel, volumeLabel, faDate, faNum } from "@/lib/format";
import type {
  BotButton,
  Discount,
  Issued,
  Msg,
  Order,
  PayMethod,
  Plan,
  ShopData,
  Sim,
  TgUser,
} from "@/lib/types";

export type Effect =
  | { type: "issue"; planId: string; pct: number; method: PayMethod; chargeWallet: boolean }
  | { type: "trial" }
  | { type: "gateway"; gateway: "zarinpal" | "idpay"; planId: string; pct: number };

export type ShopEvent =
  | { type: "text"; text: string }
  | { type: "callback"; data: string }
  | { type: "say"; text: string; buttons?: BotButton[][] }
  | { type: "place"; order: Order; text: string; buttons?: BotButton[][] }
  | {
      type: "fulfill";
      orderId: string;
      userId: string;
      planId: string;
      planTitle: string;
      panelId: string;
      method: PayMethod;
      amount: number;
      chargeWallet: boolean;
      volumeGb: number;
      limitIp: number;
      issued: Issued;
      note: string;
      gatewayRef: string;
      payUrl: string;
    }
  | { type: "reject"; orderId: string }
  | { type: "broadcast"; text: string; rows: BotButton[][]; ok: number; fail: number; note: string }
  | { type: "reset-chat" };

export type Result = { shop: ShopData; effect?: Effect };

export const REPLY_KEYS = [
  ["خرید سرویس", "سرویس‌های من"],
  ["کیف پول", "تست رایگان"],
  ["دعوت دوستان", "پشتیبانی"],
  ["راهنما"],
];

const MENU_TEXT: Record<string, string> = {
  "خرید سرویس": "buy",
  "سرویس‌های من": "my",
  "کیف پول": "wallet",
  "تست رایگان": "trial",
  "دعوت دوستان": "ref",
  پشتیبانی: "support",
  راهنما: "help",
};

let n = 0;
function mid() {
  n += 1;
  return `m${Date.now().toString(36)}${n}`;
}

export function bot(text: string, buttons?: BotButton[][], meter?: Msg["meter"]): Msg {
  return { id: mid(), from: "bot", text, buttons, at: new Date().toISOString(), meter };
}

function userMsg(text: string): Msg {
  return { id: mid(), from: "user", text, at: new Date().toISOString() };
}

function push(sim: Sim, message: Msg): Sim {
  return { ...sim, messages: [...sim.messages, message].slice(-80) };
}

function buyer(shop: ShopData): TgUser | undefined {
  return shop.users.find((u) => u.id === shop.simUserId);
}

export function quote(plan: Plan, pct: number) {
  const p = Math.min(90, Math.max(0, pct));
  return Math.max(0, Math.round((plan.priceToman * (100 - p)) / 100));
}

export function welcome(shop: ShopData): Msg {
  const user = buyer(shop);
  const row: BotButton[] = [{ text: "خرید سرویس", style: "success", kind: "callback", data: "buy" }];
  if (shop.bot.channelUrl) {
    row.push({ text: "کانال", style: "primary", kind: "url", data: shop.bot.channelUrl });
  }
  return bot(
    [
      `سلام ${user?.name ?? "دوست"}، به ${shop.bot.shopName} خوش آمدی.`,
      "پلن را انتخاب کن. بعد از پرداخت، لینک اشتراک همین‌جا می‌آید.",
      "",
      `موجودی کیف پول: ${toman(user?.balance ?? 0)}`,
    ].join("\n"),
    [row, [{ text: "پشتیبانی", style: "default", kind: "callback", data: "support" }]],
  );
}

function backRow(data = "menu"): BotButton[] {
  return [{ text: "بازگشت", style: "danger", kind: "callback", data }];
}

export function deliveryText(title: string, lines: string[], live: boolean) {
  const body = [`سرویس فعال شد.`, "", `پلن: ${title}`, ...lines];
  if (!live) {
    body.push("", "این لینک نمونه است. با وصل کردن آدرس پنل، کاربر واقعی روی سرور ساخته می‌شود.");
  }
  return body.join("\n");
}

function result(shop: ShopData, sim: Sim, effect?: Effect): Result {
  return effect ? { shop: { ...shop, sim }, effect } : { shop: { ...shop, sim } };
}

function say(shop: ShopData, text: string, buttons?: BotButton[][], sim: Sim = shop.sim): Result {
  return result(shop, { ...push(sim, bot(text, buttons)), busy: false });
}

function gate(shop: ShopData): Result | null {
  if (!shop.bot.forceJoin || shop.sim.joined || !shop.bot.channelUrl) return null;
  return result(
    shop,
    push(
      { ...shop.sim, expect: "none" },
      bot(`برای استفاده، اول در ${shop.bot.channel || "کانال"} عضو شو.`, [
        [
          { text: "ورود به کانال", style: "primary", kind: "url", data: shop.bot.channelUrl },
          { text: "عضو شدم", style: "success", kind: "callback", data: "joined" },
        ],
      ]),
    ),
  );
}

function banned(shop: ShopData): Result | null {
  if (!buyer(shop)?.banned) return null;
  return say(shop, "حسابت مسدود است. برای پیگیری به پشتیبانی پیام بده.");
}

function showBuy(shop: ShopData, sim: Sim): Result {
  const plans = shop.plans.filter((p) => p.active);
  if (!plans.length) return say(shop, "فعلاً پلنی برای فروش فعال نیست.", [backRow()], sim);
  return result(
    shop,
    push(
      { ...sim, expect: "none" },
      bot(
        "پلن را انتخاب کن. قیمت‌ها تومان است.",
        plans.map((p) => [
          {
            text: `${p.title} — ${toman(p.priceToman)}`,
            style: p.featured ? "success" : "default",
            kind: "callback",
            data: `plan:${p.id}`,
          },
        ]),
      ),
    ),
  );
}

function showPlan(shop: ShopData, sim: Sim, plan: Plan): Result {
  const price = quote(plan, sim.discountPct);
  const panel = shop.panels.find((p) => p.id === plan.panelId);
  const user = buyer(shop);
  const lines = [
    plan.title,
    `حجم: ${volumeLabel(plan.volumeGb)}`,
    `مدت: ${faNum(plan.days)} روز`,
    `دستگاه همزمان: ${faNum(plan.limitIp)}`,
    `سرور: ${panel?.name ?? "نامشخص"} (${panel?.kind === "heimdall" ? "Heimdall" : "vpn-ui"})`,
    sim.discountPct ? `تخفیف: ${faNum(sim.discountPct)}٪` : "",
    `مبلغ: ${toman(price)}`,
    user ? `موجودی تو: ${toman(user.balance)}` : "",
    "",
    "روش پرداخت را انتخاب کن.",
  ].filter(Boolean);
  const rows: BotButton[][] = [
    [{ text: "پرداخت با کیف پول", style: "success", kind: "callback", data: "pay:wallet" }],
  ];
  const online: BotButton[] = [];
  if (shop.gateways.zarinpal.enabled) {
    online.push({ text: "زرین‌پال", style: "primary", kind: "callback", data: "pay:zarinpal" });
  }
  if (shop.gateways.idpay.enabled) {
    online.push({ text: "آیدی‌پی", style: "primary", kind: "callback", data: "pay:idpay" });
  }
  if (online.length) rows.push(online);
  const manual: BotButton[] = [];
  if (shop.gateways.card.enabled) {
    manual.push({ text: "کارت‌به‌کارت", style: "default", kind: "callback", data: "pay:card" });
  }
  if (shop.gateways.crypto.enabled) {
    manual.push({ text: "تتر TRC20", style: "default", kind: "callback", data: "pay:crypto" });
  }
  if (manual.length) rows.push(manual);
  rows.push([
    {
      text: sim.discountPct ? "حذف تخفیف" : "کد تخفیف",
      style: "default",
      kind: "callback",
      data: sim.discountPct ? "cleardisc" : "discount",
    },
    { text: "بازگشت", style: "danger", kind: "callback", data: "buy" },
  ]);
  return result(shop, push({ ...sim, planId: plan.id, expect: "none" }, bot(lines.join("\n"), rows)));
}

function findDiscount(shop: ShopData, code: string): Discount | undefined {
  const c = code.trim().toUpperCase();
  return shop.discounts.find((d) => d.active && d.code.toUpperCase() === c);
}

function onPay(shop: ShopData, method: string): Result {
  if (shop.sim.busy) return result(shop, push(shop.sim, bot("صدور قبلی هنوز تمام نشده.")));
  const plan = shop.plans.find((p) => p.id === shop.sim.planId && p.active);
  const user = buyer(shop);
  if (!plan || !user) return say(shop, "اول یک پلن را انتخاب کن.");
  const price = quote(plan, shop.sim.discountPct);
  if (method === "wallet") {
    if (user.balance < price) {
      return say(
        shop,
        `موجودی کیف پول ${toman(user.balance)} است و این پلن ${toman(price)} می‌شود.`,
        [
          [{ text: "شارژ کیف پول", style: "primary", kind: "callback", data: "wallet" }],
          [{ text: "روش دیگر", style: "danger", kind: "callback", data: `plan:${plan.id}` }],
        ],
      );
    }
    return result(
      shop,
      push({ ...shop.sim, busy: true }, bot("در حال ساخت سرویس روی پنل…")),
      { type: "issue", planId: plan.id, pct: shop.sim.discountPct, method: "wallet", chargeWallet: true },
    );
  }
  if (method === "zarinpal" || method === "idpay") {
    const enabled = method === "zarinpal" ? shop.gateways.zarinpal.enabled : shop.gateways.idpay.enabled;
    if (!enabled) return say(shop, "این درگاه خاموش است.");
    const merchant = method === "zarinpal" ? shop.gateways.zarinpal.merchantId : shop.gateways.idpay.apiKey;
    if (!merchant.trim()) {
      const label = method === "zarinpal" ? "زرین‌پال" : "آیدی‌پی";
      return say(shop, `مرچنت ${label} خالی است. پرداخت آزمایشی را بزن، یا در بخش درگاه‌ها کلید را بنویس.`, [
        [{ text: "پرداخت آزمایشی موفق", style: "success", kind: "callback", data: `demopay:${method}` }],
        [{ text: "بازگشت", style: "danger", kind: "callback", data: `plan:${plan.id}` }],
      ]);
    }
    return result(
      shop,
      push({ ...shop.sim, busy: true }, bot("در حال ساخت لینک پرداخت…")),
      { type: "gateway", gateway: method, planId: plan.id, pct: shop.sim.discountPct },
    );
  }
  if (method === "card") {
    if (!shop.gateways.card.enabled) return say(shop, "کارت‌به‌کارت خاموش است.");
    const g = shop.gateways.card;
    return result(
      shop,
      push(
        { ...shop.sim, expect: "receipt", payMethod: "card", planId: plan.id },
        bot(
          [
            `مبلغ ${toman(price)} را کارت‌به‌کارت کن.`,
            "",
            cardGroups(g.number),
            `به نام ${g.owner}`,
            "",
            "بعد از واریز، شماره پیگیری را همین‌جا بفرست.",
          ].join("\n"),
          [backRow("menu")],
        ),
      ),
    );
  }
  if (method === "crypto") {
    if (!shop.gateways.crypto.enabled) return say(shop, "پرداخت رمزارز خاموش است.");
    const g = shop.gateways.crypto;
    return result(
      shop,
      push(
        { ...shop.sim, expect: "receipt", payMethod: "crypto", planId: plan.id },
        bot(
          [
            `${usdtLabel(price, g.tomanPerUsdt)} تتر روی شبکه TRC20 بفرست.`,
            "",
            g.address,
            "",
            `معادل ${toman(price)}`,
            "هش تراکنش را بعد از انتقال بفرست.",
          ].join("\n"),
          [backRow("menu")],
        ),
      ),
    );
  }
  return say(shop, "این روش پرداخت شناخته نشد.");
}

function showServices(shop: ShopData, sim: Sim): Result {
  const user = buyer(shop);
  const list = user?.services ?? [];
  if (!list.length) {
    return say(shop, "هنوز سرویسی به نام تو ثبت نشده.", [
      [{ text: "خرید سرویس", style: "success", kind: "callback", data: "buy" }],
    ], sim);
  }
  return result(
    shop,
    push(
      { ...sim, expect: "none" },
      bot(
        "سرویس‌هایت:",
        list.map((s) => [
          {
            text: `${s.planTitle}${s.live ? "" : " · نمونه"}`,
            style: s.status === "active" ? "primary" : "default",
            kind: "callback",
            data: `svc:${s.id}`,
          },
        ]),
      ),
    ),
  );
}

function showService(shop: ShopData, sim: Sim, id: string): Result {
  const svc = buyer(shop)?.services.find((s) => s.id === id);
  if (!svc) return say(shop, "این سرویس پیدا نشد.", undefined, sim);
  const text = [
    svc.planTitle,
    `وضعیت: ${svc.status === "active" ? "فعال" : "منقضی"}`,
    `حجم: ${volumeLabel(svc.volumeGb)}`,
    svc.volumeGb > 0 ? `مصرف: ${faNum(svc.usedGb)} گیگ` : "مصرف روی اشتراک پنل دیده می‌شود.",
    `انقضا: ${faDate(svc.expiresAt)}`,
    `سرور: ${svc.panelName}`,
    `پروتکل: ${svc.protocol}`,
    "",
    "لینک اشتراک:",
    svc.subLink,
    "",
    "کانفیگ:",
    svc.configLink,
  ];
  if (!svc.live) text.push("", "نمونهٔ محلی است و به سرور وصل نمی‌شود.");
  const rows: BotButton[][] = [
    [{ text: "کپی لینک اشتراک", style: "success", kind: "callback", data: `copy:${svc.id}` }],
  ];
  if (shop.plans.some((p) => p.id === svc.planId && p.active)) {
    rows.push([{ text: "تمدید همین پلن", style: "primary", kind: "callback", data: `plan:${svc.planId}` }]);
  }
  rows.push([{ text: "سرویس‌ها", style: "default", kind: "callback", data: "my" }]);
  return result(shop, push(sim, bot(text.join("\n"), rows, svc.volumeGb > 0 ? { used: svc.usedGb, total: svc.volumeGb } : undefined)));
}

function showWallet(shop: ShopData, sim: Sim): Result {
  const user = buyer(shop);
  return result(
    shop,
    push(
      { ...sim, expect: "none" },
      bot(`موجودی: ${toman(user?.balance ?? 0)}\nیک مبلغ را انتخاب کن تا به کیف پول اضافه شود.`, [
        [
          { text: "۵۰ هزار", style: "primary", kind: "callback", data: "charge:50000" },
          { text: "۱۰۰ هزار", style: "primary", kind: "callback", data: "charge:100000" },
        ],
        [{ text: "۲۰۰ هزار", style: "success", kind: "callback", data: "charge:200000" }],
        backRow(),
      ]),
    ),
  );
}

function onText(shop: ShopData, raw: string): Result {
  const text = raw.trim();
  if (!text) return { shop };
  let sim = push(shop.sim, userMsg(text));
  const blocked = banned({ ...shop, sim });
  if (blocked && !text.startsWith("/start")) return blocked;
  if (text.startsWith("/start")) {
    const arg = text.split(/\s+/)[1] ?? "";
    let users = shop.users;
    if (arg.startsWith("ref_")) {
      const code = arg.slice(4);
      users = users.map((u) => {
        if (u.id !== shop.simUserId || u.referredBy || u.referralCode === code) return u;
        if (!shop.users.some((x) => x.referralCode === code)) return u;
        return { ...u, referredBy: code };
      });
    }
    const nextSim: Sim = { ...sim, expect: "none", busy: false, discountPct: 0, planId: "" };
    const next: ShopData = { ...shop, users, sim: nextSim };
    const held = gate(next);
    if (held) return held;
    return result(next, push(next.sim, welcome(next)));
  }
  const menu = MENU_TEXT[text];
  if (menu) {
    const nextSim: Sim = { ...sim, expect: "none" };
    return onCallback({ ...shop, sim: nextSim }, menu, true);
  }
  const held = gate({ ...shop, sim });
  if (held) return held;
  if (sim.expect === "discount") {
    const found = findDiscount(shop, text);
    if (!found) {
      return say(shop, "این کد معتبر نیست. کد دیگری بفرست یا بازگشت را بزن.", [backRow(`plan:${sim.planId}`)], sim);
    }
    const plan = shop.plans.find((p) => p.id === sim.planId);
    const nextSim = { ...sim, discountPct: found.percent, expect: "none" as const };
    if (!plan) return say(shop, `تخفیف ${faNum(found.percent)}٪ ثبت شد.`, undefined, nextSim);
    return showPlan(shop, nextSim, plan);
  }
  if (sim.expect === "receipt") {
    if (text.length < 3) return say(shop, "شماره پیگیری یا هش را کامل‌تر بفرست.", undefined, sim);
    const plan = shop.plans.find((p) => p.id === sim.planId);
    const user = buyer(shop);
    if (!plan || !user) return say(shop, "سفارش ناتمام ماند. دوباره از خرید شروع کن.", undefined, sim);
    const order: Order = {
      id: `KM-${2400 + shop.orders.length}`,
      userId: user.id,
      userName: user.name,
      planId: plan.id,
      planTitle: plan.title,
      amount: quote(plan, sim.discountPct),
      method: sim.payMethod === "crypto" ? "crypto" : "card",
      status: "pending",
      createdAt: new Date().toISOString(),
      note: text,
      gatewayRef: "",
      payUrl: "",
    };
    return result(
      { ...shop, orders: [order, ...shop.orders] },
      push(
        { ...sim, expect: "none", payMethod: "" },
        bot(`رسید سفارش ${order.id} ثبت شد.\nبعد از تایید، کانفیگ همین‌جا می‌آید.`, [backRow()]),
      ),
    );
  }
  if (sim.expect === "support") {
    const user = buyer(shop);
    const ticket = {
      id: `t${Date.now().toString(36)}`,
      userId: user?.id ?? "",
      userName: user?.name ?? "کاربر",
      text,
      at: new Date().toISOString(),
      open: true,
    };
    return result(
      { ...shop, tickets: [ticket, ...shop.tickets] },
      push({ ...sim, expect: "none" }, bot("پیامت برای ادمین ثبت شد.", [backRow()])),
    );
  }
  return say(shop, "این را نفهمیدم. از دکمه‌های پایین استفاده کن.", undefined, sim);
}

function onCallback(shop: ShopData, data: string, fromMenu = false): Result {
  const sim0 = shop.sim;
  if (data === "joined") {
    const next = { ...shop, sim: { ...sim0, joined: true } };
    return result(next, push(next.sim, welcome(next)));
  }
  const held = gate(shop);
  if (held && data !== "menu") return held;
  const block = banned(shop);
  if (block) return block;
  if (data === "menu" || data === "start") {
    const nextSim: Sim = { ...sim0, expect: "none", busy: false, planId: "", discountPct: 0 };
    const next: ShopData = { ...shop, sim: nextSim };
    return result(next, push(next.sim, welcome(next)));
  }
  if (data === "buy") return showBuy(shop, { ...sim0, expect: "none" });
  if (data.startsWith("plan:")) {
    const plan = shop.plans.find((p) => p.id === data.slice(5) && p.active);
    if (!plan) return say(shop, "این پلن دیگر فعال نیست.");
    return showPlan(shop, sim0, plan);
  }
  if (data === "discount") {
    if (!sim0.planId) return say(shop, "اول پلن را انتخاب کن.");
    return result(
      shop,
      push(
        { ...sim0, expect: "discount" },
        bot("کد تخفیف را بفرست.", [[{ text: "بدون کد", style: "danger", kind: "callback", data: `plan:${sim0.planId}` }]]),
      ),
    );
  }
  if (data === "cleardisc") {
    const plan = shop.plans.find((p) => p.id === sim0.planId);
    const sim = { ...sim0, discountPct: 0 };
    if (!plan) return say(shop, "تخفیف برداشته شد.", undefined, sim);
    return showPlan(shop, sim, plan);
  }
  if (data.startsWith("pay:")) return onPay(shop, data.slice(4));
  if (data.startsWith("demopay:")) {
    const method = data.slice(8) as PayMethod;
    if (!sim0.planId) return say(shop, "پلن انتخاب نشده.");
    return result(
      shop,
      push({ ...sim0, busy: true }, bot("پرداخت آزمایشی ثبت شد. در حال صدور…")),
      { type: "issue", planId: sim0.planId, pct: sim0.discountPct, method, chargeWallet: false },
    );
  }
  if (data === "my") return showServices(shop, sim0);
  if (data.startsWith("svc:")) return showService(shop, sim0, data.slice(4));
  if (data === "wallet") return showWallet(shop, sim0);
  if (data.startsWith("charge:")) {
    const amount = Number(data.slice(7));
    if (!Number.isFinite(amount) || amount <= 0) return say(shop, "مبلغ نامعتبر است.");
    const users = shop.users.map((u) =>
      u.id === shop.simUserId ? { ...u, balance: u.balance + amount } : u,
    );
    const next = { ...shop, users };
    return say(next, `${toman(amount)} به کیف پول اضافه شد.\nموجودی: ${toman(buyer(next)?.balance ?? 0)}`, [
      [{ text: "خرید سرویس", style: "success", kind: "callback", data: "buy" }],
    ]);
  }
  if (data === "trial") {
    if (!shop.bot.trialEnabled) return say(shop, "تست رایگان الان بسته است.");
    const user = buyer(shop);
    if (user?.trialUsed) return say(shop, "تست را قبلاً گرفته‌ای.");
    if (sim0.busy) return result(shop, push(sim0, bot("چند لحظه صبر کن.")));
    return result(shop, push({ ...sim0, busy: true }, bot("در حال ساخت اکانت تست…")), { type: "trial" });
  }
  if (data === "ref") {
    const user = buyer(shop);
    const code = user?.referralCode ?? "";
    const botName = shop.bot.username || "your_bot";
    return say(
      shop,
      [
        `کد دعوت: ${code}`,
        `با هر خرید از این کد، ${faNum(shop.bot.referralPercent)}٪ به کیف پولت برمی‌گردد.`,
        "",
        `https://t.me/${botName}?start=ref_${code}`,
      ].join("\n"),
      [[{ text: "کپی کد", style: "success", kind: "callback", data: `copycode:${code}` }]],
    );
  }
  if (data.startsWith("copycode:")) {
    return say(shop, `کد ${data.slice(9)} را بردار و برای دوستت بفرست.`);
  }
  if (data === "support") {
    return result(
      shop,
      push(
        { ...sim0, expect: "support" },
        bot(`پیامت را بنویس. پشتیبانی: ${shop.bot.support || "همین‌جا"}`, [backRow()]),
      ),
    );
  }
  if (data === "help") {
    return say(
      shop,
      [
        "خرید سرویس: انتخاب پلن و پرداخت",
        "سرویس‌های من: لینک اشتراک و حجم",
        "کیف پول: شارژ و پرداخت سریع",
        "تست رایگان: یک‌بار برای هر کاربر",
        "دعوت دوستان: سهم از خرید",
        "",
        "دکمه‌های رنگی پیام‌ها: سبز برای تایید، آبی برای لینک، قرمز برای انصراف.",
      ].join("\n"),
    );
  }
  if (data.startsWith("copy:")) return { shop };
  if (!fromMenu && data) return say(shop, "این دکمه در ربات فرمانی ندارد.");
  return { shop };
}

export function reduce(shop: ShopData, event: ShopEvent): Result {
  switch (event.type) {
    case "text":
      return onText(shop, event.text);
    case "callback":
      return onCallback(shop, event.data);
    case "say":
      return say(shop, event.text, event.buttons);
    case "place":
      return result(
        { ...shop, orders: [event.order, ...shop.orders] },
        push({ ...shop.sim, busy: false, expect: "none" }, bot(event.text, event.buttons)),
      );
    case "reject": {
      const order = shop.orders.find((o) => o.id === event.orderId);
      const orders = shop.orders.map((o) =>
        o.id === event.orderId ? { ...o, status: "rejected" as const } : o,
      );
      let sim = shop.sim;
      if (order?.userId === shop.simUserId) {
        sim = push(sim, bot(`سفارش ${order.id} رد شد. اگر پول جابه‌جا شده به پشتیبانی بنویس.`));
      }
      return result({ ...shop, orders }, sim);
    }
    case "broadcast": {
      const sim = push(shop.sim, bot(event.text, event.rows));
      const history = [
        { at: new Date().toISOString(), ok: event.ok, fail: event.fail, note: event.note },
        ...shop.broadcast.history,
      ].slice(0, 12);
      return {
        shop: { ...shop, sim, broadcast: { ...shop.broadcast, history } },
      };
    }
    case "reset-chat": {
      const sim = { ...shop.sim, expect: "none" as const, busy: false, planId: "", discountPct: 0, messages: [] };
      const next = { ...shop, sim };
      return result(next, push(sim, welcome(next)));
    }
    case "fulfill": {
      const user = shop.users.find((u) => u.id === event.userId);
      if (!user) return say(shop, "کاربر سفارش پیدا نشد.");
      if (event.chargeWallet && user.balance < event.amount) {
        return say(shop, "موجودی کیف پول وسط صدور کم شد. دوباره تلاش کن.");
      }
      const existing = event.orderId ? shop.orders.find((o) => o.id === event.orderId) : undefined;
      if (existing?.status === "delivered") return { shop: { ...shop, sim: { ...shop.sim, busy: false } } };
      const panel = shop.panels.find((p) => p.id === event.panelId);
      const service = {
        id: `sv-${shop.users.reduce((c, u) => c + u.services.length, 0) + 1}`,
        planId: event.planId,
        planTitle: event.planTitle,
        panelId: event.panelId,
        panelKind: panel?.kind ?? "vpn-ui",
        panelName: panel?.name ?? "",
        protocol: event.issued.protocol,
        email: event.issued.email,
        uuid: event.issued.uuid,
        subId: event.issued.subId,
        configLink: event.issued.configLink,
        subLink: event.issued.subLink,
        volumeGb: event.volumeGb,
        usedGb: 0,
        limitIp: event.limitIp,
        expiresAt: event.issued.expiresAt,
        status: "active" as const,
        live: event.issued.live,
        createdAt: new Date().toISOString(),
      };
      const bonusUser = shop.users.find(
        (u) => event.method !== "trial" && event.amount > 0 && u.referralCode === user.referredBy && u.id !== user.id,
      );
      const bonus = bonusUser ? Math.round((event.amount * shop.bot.referralPercent) / 100) : 0;
      const users = shop.users.map((u) => {
        if (u.id === user.id) {
          return {
            ...u,
            balance: event.chargeWallet ? u.balance - event.amount : u.balance,
            trialUsed: event.method === "trial" ? true : u.trialUsed,
            services: [service, ...u.services],
          };
        }
        if (bonusUser && u.id === bonusUser.id) return { ...u, balance: u.balance + bonus };
        return u;
      });
      const order: Order = existing
        ? { ...existing, status: "delivered", gatewayRef: event.gatewayRef || existing.gatewayRef, payUrl: event.payUrl || existing.payUrl }
        : {
            id: event.orderId || `KM-${2400 + shop.orders.length}`,
            userId: user.id,
            userName: user.name,
            planId: event.planId,
            planTitle: event.planTitle,
            amount: event.amount,
            method: event.method,
            status: "delivered",
            createdAt: new Date().toISOString(),
            note: event.note,
            gatewayRef: event.gatewayRef,
            payUrl: event.payUrl,
          };
      const orders = existing
        ? shop.orders.map((o) => (o.id === existing.id ? order : o))
        : [order, ...shop.orders];
      let sim: Sim = { ...shop.sim, busy: false, expect: "none", discountPct: 0, payMethod: "" };
      if (user.id === shop.simUserId) {
        const text = deliveryText(
          event.planTitle,
          [
            `حجم: ${volumeLabel(event.volumeGb)}`,
            `انقضا: ${faDate(service.expiresAt)}`,
            `سرور: ${service.panelName}`,
            "",
            "لینک اشتراک:",
            service.subLink,
            "",
            "کانفیگ:",
            service.configLink,
          ],
          service.live,
        );
        sim = push(sim, bot(text, [
          [{ text: "کپی لینک اشتراک", style: "success", kind: "callback", data: `copy:${service.id}` }],
          [
            { text: "سرویس‌های من", style: "primary", kind: "callback", data: "my" },
            { text: "منو", style: "default", kind: "callback", data: "menu" },
          ],
        ]));
      }
      return { shop: { ...shop, users, orders, sim } };
    }
    default:
      return { shop };
  }
}
