import { welcome } from "@/lib/engine";
import type { Order, Panel, Plan, Service, ShopData, TgUser } from "@/lib/types";

function ago(days: number, hour = 12) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, 18, 0, 0);
  return d.toISOString();
}

function ahead(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(20, 0, 0, 0);
  return d.toISOString();
}

const panels: Panel[] = [
  {
    id: "p_vpn",
    kind: "vpn-ui",
    name: "آلمان · vpn-ui",
    baseUrl: "",
    basePath: "",
    username: "",
    password: "",
    subBase: "",
    publicHost: "de.example.com",
    bytesQuota: true,
    status: "demo",
    inbounds: [
      { id: 1, remark: "VLESS-DE", protocol: "vless", port: 443, enable: true, clientCount: 12 },
    ],
    lastError: "",
    checkedAt: "",
  },
  {
    id: "p_heim",
    kind: "heimdall",
    name: "هلند · Heimdall",
    baseUrl: "",
    basePath: "",
    username: "",
    password: "",
    subBase: "",
    publicHost: "nl.example.com",
    bytesQuota: true,
    status: "demo",
    inbounds: [
      { id: 3, remark: "VLESS-NL", protocol: "vless", port: 2053, enable: true, clientCount: 7 },
    ],
    lastError: "",
    checkedAt: "",
  },
];

const plans: Plan[] = [
  {
    id: "p30",
    title: "۳۰ گیگ آلمان",
    volumeGb: 30,
    days: 30,
    priceToman: 49000,
    panelId: "p_vpn",
    inboundId: 1,
    limitIp: 2,
    active: true,
    featured: false,
  },
  {
    id: "p50",
    title: "۵۰ گیگ هلند",
    volumeGb: 50,
    days: 30,
    priceToman: 79000,
    panelId: "p_heim",
    inboundId: 3,
    limitIp: 2,
    active: true,
    featured: true,
  },
  {
    id: "p100",
    title: "۱۰۰ گیگ آلمان",
    volumeGb: 100,
    days: 30,
    priceToman: 129000,
    panelId: "p_vpn",
    inboundId: 1,
    limitIp: 3,
    active: true,
    featured: false,
  },
  {
    id: "pun",
    title: "نامحدود آلمان",
    volumeGb: 0,
    days: 30,
    priceToman: 199000,
    panelId: "p_vpn",
    inboundId: 1,
    limitIp: 4,
    active: true,
    featured: false,
  },
];

function svc(partial: Service): Service {
  return partial;
}

const meService = svc({
  id: "sv-1",
  planId: "p30",
  planTitle: "۳۰ گیگ آلمان",
  panelId: "p_vpn",
  panelKind: "vpn-ui",
  panelName: "آلمان · vpn-ui",
  protocol: "vless",
  email: "km10001-demo01",
  uuid: "6f1c2a40-1111-4a1e-9c11-demo00000001",
  subId: "demo01kimia0001",
  configLink:
    "vless://6f1c2a40-1111-4a1e-9c11-demo00000001@de.example.com:443?type=tcp&security=reality&encryption=none&fp=chrome&sni=www.example.com&pbk=DEMO_PUBLIC_KEY&sid=ab12cd34&flow=xtls-rprx-vision#30G",
  subLink: "https://de.example.com/sub/demo01kimia0001",
  volumeGb: 30,
  usedGb: 6.4,
  limitIp: 2,
  expiresAt: ahead(12),
  status: "active",
  live: false,
  createdAt: ago(18, 10),
});

function user(partial: TgUser): TgUser {
  return partial;
}

const users: TgUser[] = [
  user({
    id: "u_me",
    name: "پیش‌نمایش",
    username: "preview",
    telegramId: 10001,
    chatId: null,
    balance: 180000,
    referralCode: "KIMIA10001",
    referredBy: null,
    trialUsed: false,
    banned: false,
    joinedAt: ago(20, 9),
    services: [meService],
  }),
  user({
    id: "u_sara",
    name: "سارا محمدی",
    username: "sara_m",
    telegramId: 20011,
    chatId: null,
    balance: 20000,
    referralCode: "KIMIA20011",
    referredBy: null,
    trialUsed: true,
    banned: false,
    joinedAt: ago(40),
    services: [
      svc({
        ...meService,
        id: "sv-2",
        planId: "p50",
        planTitle: "۵۰ گیگ هلند",
        panelId: "p_heim",
        panelKind: "heimdall",
        panelName: "هلند · Heimdall",
        email: "km20011-a1",
        subId: "sara50nl",
        subLink: "https://nl.example.com/sub/sara50nl",
        configLink: "vless://11111111-2222-4333-8444-555555555555@nl.example.com:2053?type=tcp&security=reality#50G",
        volumeGb: 50,
        usedGb: 22,
        expiresAt: ahead(9),
        createdAt: ago(21),
      }),
    ],
  }),
  user({
    id: "u_arman",
    name: "آرمین کاظمی",
    username: "arman",
    telegramId: 20022,
    chatId: null,
    balance: 0,
    referralCode: "KIMIA20022",
    referredBy: "KIMIA10001",
    trialUsed: true,
    banned: false,
    joinedAt: ago(15),
    services: [],
  }),
  user({
    id: "u_nilo",
    name: "نیلوفر رجبی",
    username: "niloo",
    telegramId: 20033,
    chatId: null,
    balance: 15000,
    referralCode: "KIMIA20033",
    referredBy: null,
    trialUsed: false,
    banned: false,
    joinedAt: ago(8),
    services: [],
  }),
  user({
    id: "u_reza",
    name: "رضا نوری",
    username: "reza_n",
    telegramId: 20044,
    chatId: null,
    balance: 0,
    referralCode: "KIMIA20044",
    referredBy: null,
    trialUsed: true,
    banned: true,
    joinedAt: ago(60),
    services: [],
  }),
];

function order(partial: Order): Order {
  return partial;
}

const orders: Order[] = [
  order({
    id: "KM-2401",
    userId: "u_me",
    userName: "پیش‌نمایش",
    planId: "p50",
    planTitle: "۵۰ گیگ هلند",
    amount: 79000,
    method: "card",
    status: "pending",
    createdAt: ago(0, 9),
    note: "پیگیری ۴۸۲۱۹۱",
    gatewayRef: "",
    payUrl: "",
  }),
  order({
    id: "KM-2394",
    userId: "u_sara",
    userName: "سارا محمدی",
    planId: "p100",
    planTitle: "۱۰۰ گیگ آلمان",
    amount: 129000,
    method: "zarinpal",
    status: "delivered",
    createdAt: ago(1, 16),
    note: "",
    gatewayRef: "",
    payUrl: "",
  }),
  order({
    id: "KM-2390",
    userId: "u_nilo",
    userName: "نیلوفر رجبی",
    planId: "p30",
    planTitle: "۳۰ گیگ آلمان",
    amount: 49000,
    method: "idpay",
    status: "delivered",
    createdAt: ago(2, 13),
    note: "",
    gatewayRef: "",
    payUrl: "",
  }),
  order({
    id: "KM-2384",
    userId: "u_arman",
    userName: "آرمین کاظمی",
    planId: "pun",
    planTitle: "نامحدود آلمان",
    amount: 199000,
    method: "crypto",
    status: "delivered",
    createdAt: ago(3, 19),
    note: "txid demo",
    gatewayRef: "",
    payUrl: "",
  }),
  order({
    id: "KM-2377",
    userId: "u_sara",
    userName: "سارا محمدی",
    planId: "p50",
    planTitle: "۵۰ گیگ هلند",
    amount: 79000,
    method: "wallet",
    status: "delivered",
    createdAt: ago(5, 11),
    note: "",
    gatewayRef: "",
    payUrl: "",
  }),
  order({
    id: "KM-2370",
    userId: "u_me",
    userName: "پیش‌نمایش",
    planId: "p30",
    planTitle: "۳۰ گیگ آلمان",
    amount: 49000,
    method: "wallet",
    status: "delivered",
    createdAt: ago(6, 15),
    note: "",
    gatewayRef: "",
    payUrl: "",
  }),
  order({
    id: "KM-2361",
    userId: "u_nilo",
    userName: "نیلوفر رجبی",
    planId: "p50",
    planTitle: "۵۰ گیگ هلند",
    amount: 79000,
    method: "card",
    status: "rejected",
    createdAt: ago(8, 18),
    note: "رسید ناخوانا",
    gatewayRef: "",
    payUrl: "",
  }),
  order({
    id: "KM-2355",
    userId: "u_sara",
    userName: "سارا محمدی",
    planId: "pun",
    planTitle: "نامحدود آلمان",
    amount: 199000,
    method: "zarinpal",
    status: "delivered",
    createdAt: ago(11, 12),
    note: "",
    gatewayRef: "",
    payUrl: "",
  }),
];

export function createSeed(): ShopData {
  const shop: ShopData = {
    bot: {
      shopName: "کیمیالاین",
      token: "",
      username: "kimia_line_bot",
      adminChatId: "",
      channel: "@kimia_line",
      channelUrl: "https://t.me/kimia_line",
      forceJoin: false,
      support: "@kimia_support",
      trialEnabled: true,
      trialGb: 1,
      trialDays: 1,
      referralPercent: 10,
      identity: "",
    },
    panels,
    plans,
    users,
    orders,
    tickets: [
      {
        id: "t1",
        userId: "u_nilo",
        userName: "نیلوفر رجبی",
        text: "سرور هلند برای من کند است. می‌شود روی آلمان عوض شود؟",
        at: ago(0, 8),
        open: true,
      },
    ],
    discounts: [{ code: "KIMIA20", percent: 20, active: true }],
    gateways: {
      zarinpal: { enabled: true, merchantId: "", sandbox: true },
      idpay: { enabled: true, apiKey: "", sandbox: true },
      card: { enabled: true, number: "0000111122223333", owner: "فروشگاه کیمیالاین" },
      crypto: {
        enabled: true,
        address: "TKimiaLineDemoWallet11111111111111",
        tomanPerUsdt: 70000,
      },
    },
    broadcast: {
      text: "<b>پیشنهاد آخر هفته</b>\nتا جمعه با کد <code>KIMIA20</code> روی پلن‌های حجمی ۲۰٪ تخفیف داری.",
      rows: [
        [
          { text: "خرید با تخفیف", style: "success", kind: "callback", data: "buy" },
          { text: "کانال", style: "primary", kind: "url", data: "https://t.me/kimia_line" },
        ],
        [{ text: "بعداً یادم باشه", style: "danger", kind: "callback", data: "menu" }],
      ],
      audience: "all",
      chatIds: "",
      history: [],
    },
    simUserId: "u_me",
    sim: {
      joined: true,
      expect: "none",
      planId: "",
      discountPct: 0,
      payMethod: "",
      busy: false,
      messages: [],
    },
  };
  shop.sim.messages = [welcome(shop)];
  return shop;
}
