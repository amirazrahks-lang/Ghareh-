import type { BotButton } from "@/lib/types";

export type TelegramRequest =
  | { op: "getMe"; token: string }
  | { op: "broadcast"; token: string; text: string; rows: BotButton[][]; chatIds: string[] };

export type TelegramResponse =
  | { ok: true; op: "getMe"; id: number; username: string; name: string }
  | { ok: true; op: "broadcast"; okCount: number; failCount: number; note: string }
  | { ok: false; error: string };

const TOKEN = /^\d{6,}:[A-Za-z0-9_-]{20,}$/;

function markup(rows: BotButton[][], withStyle: boolean) {
  return {
    inline_keyboard: rows.map((row) =>
      row.map((button) => {
        const item: Record<string, string> = { text: button.text.slice(0, 64) };
        if (withStyle && button.style !== "default") item.style = button.style;
        if (button.kind === "url") item.url = button.data;
        else item.callback_data = button.data.slice(0, 64);
        return item;
      }),
    ),
  };
}

async function call(token: string, method: string, body?: unknown) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: body ? "POST" : "GET",
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000),
  });
  const json = (await res.json()) as { ok: boolean; description?: string; result?: Record<string, unknown> };
  return json;
}

async function sendOne(token: string, chatId: string, text: string, rows: BotButton[][]) {
  const base = {
    chat_id: chatId,
    text,
    disable_web_page_preview: true,
    reply_markup: markup(rows, true),
  };
  let res = await call(token, "sendMessage", { ...base, parse_mode: "HTML" });
  let stripped = false;
  if (!res.ok && /style/i.test(res.description || "")) {
    stripped = true;
    res = await call(token, "sendMessage", {
      ...base,
      parse_mode: "HTML",
      reply_markup: markup(rows, false),
    });
  }
  if (!res.ok && /parse|can't parse/i.test(res.description || "")) {
    res = await call(token, "sendMessage", { ...base, reply_markup: markup(rows, !stripped) });
  }
  return { ok: res.ok, description: res.description || "", stripped };
}

export async function runTelegram(input: TelegramRequest): Promise<TelegramResponse> {
  if (!TOKEN.test(input.token.trim())) return { ok: false, error: "توکن ربات معتبر نیست." };
  const token = input.token.trim();
  try {
    if (input.op === "getMe") {
      const res = await call(token, "getMe");
      if (!res.ok || !res.result) return { ok: false, error: res.description || "تلگرام توکن را نپذیرفت." };
      return {
        ok: true,
        op: "getMe",
        id: Number(res.result.id) || 0,
        username: String(res.result.username ?? ""),
        name: String(res.result.first_name ?? ""),
      };
    }
    const ids = [...new Set(input.chatIds.map((id) => id.trim()).filter((id) => /^-?\d{5,}$/.test(id)))].slice(0, 30);
    if (!ids.length) return { ok: false, error: "شناسه عددی چت معتبری نیست." };
    if (!input.text.trim()) return { ok: false, error: "متن پیام خالی است." };
    let okCount = 0;
    let failCount = 0;
    let stripped = false;
    let last = "";
    for (const id of ids) {
      const sent = await sendOne(token, id, input.text.slice(0, 3500), input.rows || []);
      if (sent.ok) okCount += 1;
      else {
        failCount += 1;
        last = sent.description;
      }
      if (sent.stripped) stripped = true;
    }
    const note = [
      okCount ? `${okCount} پیام رسید` : "",
      failCount ? `${failCount} ناموفق${last ? ` (${last})` : ""}` : "",
      stripped ? "این کلاینت تلگرام سبک رنگی را نداشت؛ بدون رنگ فرستاده شد." : "",
    ]
      .filter(Boolean)
      .join(" · ");
    return { ok: true, op: "broadcast", okCount, failCount, note: note || "ارسال شد." };
  } catch (error) {
    const message = error instanceof Error ? error.message : "خطای تلگرام";
    if (/abort|timeout/i.test(message)) return { ok: false, error: "تلگرام پاسخ نداد." };
    return { ok: false, error: "ارسال به تلگرام انجام نشد." };
  }
}
