export type PanelKind = "vpn-ui" | "heimdall";
export type BtnStyle = "default" | "primary" | "success" | "danger";
export type PayMethod = "wallet" | "zarinpal" | "idpay" | "card" | "crypto" | "trial";
export type OrderStatus = "pending" | "delivered" | "rejected";
export type Audience = "all" | "active" | "idle";

export type BotButton = {
  text: string;
  style: BtnStyle;
  kind: "callback" | "url";
  data: string;
};

export type Inbound = {
  id: number;
  remark: string;
  protocol: string;
  port: number;
  enable: boolean;
  clientCount: number;
};

export type Panel = {
  id: string;
  kind: PanelKind;
  name: string;
  baseUrl: string;
  basePath: string;
  username: string;
  password: string;
  subBase: string;
  publicHost: string;
  bytesQuota: boolean;
  status: "demo" | "online" | "offline";
  inbounds: Inbound[];
  lastError: string;
  checkedAt: string;
};

export type Plan = {
  id: string;
  title: string;
  volumeGb: number;
  days: number;
  priceToman: number;
  panelId: string;
  inboundId: number;
  limitIp: number;
  active: boolean;
  featured: boolean;
};

export type Service = {
  id: string;
  planId: string;
  planTitle: string;
  panelId: string;
  panelKind: PanelKind;
  panelName: string;
  protocol: string;
  email: string;
  uuid: string;
  subId: string;
  configLink: string;
  subLink: string;
  volumeGb: number;
  usedGb: number;
  limitIp: number;
  expiresAt: string;
  status: "active" | "expired";
  live: boolean;
  createdAt: string;
};

export type TgUser = {
  id: string;
  name: string;
  username: string;
  telegramId: number;
  chatId: number | null;
  balance: number;
  referralCode: string;
  referredBy: string | null;
  trialUsed: boolean;
  banned: boolean;
  joinedAt: string;
  services: Service[];
};

export type Order = {
  id: string;
  userId: string;
  userName: string;
  planId: string;
  planTitle: string;
  amount: number;
  method: PayMethod;
  status: OrderStatus;
  createdAt: string;
  note: string;
  gatewayRef: string;
  payUrl: string;
};

export type Ticket = {
  id: string;
  userId: string;
  userName: string;
  text: string;
  at: string;
  open: boolean;
};

export type Discount = {
  code: string;
  percent: number;
  active: boolean;
};

export type Gateways = {
  zarinpal: { enabled: boolean; merchantId: string; sandbox: boolean };
  idpay: { enabled: boolean; apiKey: string; sandbox: boolean };
  card: { enabled: boolean; number: string; owner: string };
  crypto: { enabled: boolean; address: string; tomanPerUsdt: number };
};

export type BotSettings = {
  shopName: string;
  token: string;
  username: string;
  adminChatId: string;
  channel: string;
  channelUrl: string;
  forceJoin: boolean;
  support: string;
  trialEnabled: boolean;
  trialGb: number;
  trialDays: number;
  referralPercent: number;
  identity: string;
};

export type Msg = {
  id: string;
  from: "bot" | "user";
  text: string;
  buttons?: BotButton[][];
  at: string;
  meter?: { used: number; total: number };
};

export type Expect = "none" | "discount" | "receipt" | "support";

export type Sim = {
  joined: boolean;
  expect: Expect;
  planId: string;
  discountPct: number;
  payMethod: PayMethod | "";
  busy: boolean;
  messages: Msg[];
};

export type Broadcast = {
  text: string;
  rows: BotButton[][];
  audience: Audience;
  chatIds: string;
  history: { at: string; ok: number; fail: number; note: string }[];
};

export type ShopData = {
  bot: BotSettings;
  panels: Panel[];
  plans: Plan[];
  users: TgUser[];
  orders: Order[];
  tickets: Ticket[];
  discounts: Discount[];
  gateways: Gateways;
  broadcast: Broadcast;
  simUserId: string;
  sim: Sim;
};

export type Issued = {
  email: string;
  uuid: string;
  subId: string;
  configLink: string;
  subLink: string;
  expiresAt: string;
  live: boolean;
  protocol: string;
};
