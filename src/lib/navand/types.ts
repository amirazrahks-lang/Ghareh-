export type Family = "v2ray" | "wireguard" | "amnezia" | "openvpn" | "l2tp" | "cisco";

export type Fact = { label: string; value: string };

export type Profile = {
  id: string;
  family: Family;
  protocol: string;
  name: string;
  endpoint: string;
  raw: string;
  facts: Fact[];
  issues: string[];
  createdAt: number;
};

export type ViewId = "vault" | "add" | "guide" | "look";

export const FAMILIES: { id: Family; label: string; hint: string }[] = [
  { id: "v2ray", label: "وی‌تو‌ری", hint: "VLESS · VMess · Trojan · SS" },
  { id: "wireguard", label: "وایرگارد", hint: "WireGuard" },
  { id: "amnezia", label: "آمنزیا", hint: "AmneziaWG" },
  { id: "openvpn", label: "اوپن‌وی‌پی‌ان", hint: "OpenVPN" },
  { id: "l2tp", label: "ال‌تو‌تی‌پی", hint: "L2TP / IPsec" },
  { id: "cisco", label: "سیسکو", hint: "AnyConnect" },
];
