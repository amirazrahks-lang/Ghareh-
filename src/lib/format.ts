import type { OrderStatus, PayMethod } from "@/lib/types";

export function faNum(n: number) {
  return new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(n);
}

export function toman(n: number) {
  return `${faNum(Math.round(n))} تومان`;
}

export function volumeLabel(gb: number) {
  if (gb <= 0) return "نامحدود";
  return `${faNum(gb)} گیگ`;
}

export function faDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("fa-IR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function faDay(d: Date) {
  return new Intl.DateTimeFormat("fa-IR", { day: "numeric", month: "short" }).format(d);
}

export function cardGroups(num: string) {
  const d = num.replace(/\D/g, "");
  return d.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function usdtLabel(amountToman: number, rate: number) {
  if (!rate) return "—";
  return faNum(Math.round((amountToman / rate) * 100) / 100);
}

export const METHOD_LABEL: Record<PayMethod, string> = {
  wallet: "کیف پول",
  zarinpal: "زرین‌پال",
  idpay: "آیدی‌پی",
  card: "کارت‌به‌کارت",
  crypto: "تتر",
  trial: "تست",
};

export const STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "منتظر تایید",
  delivered: "تحویل شد",
  rejected: "رد شد",
};

export function dayKey(d: Date) {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

export function richHtml(input: string) {
  const esc = input.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");
  return esc.replace(/<(\/?)(b|i|code)>/g, "<$1$2>").replace(/\n/g, "<br/>");
}
