export type PayRequest =
  | {
      op: "request";
      gateway: "zarinpal" | "idpay";
      merchant: string;
      sandbox: boolean;
      amountToman: number;
      description: string;
      callbackUrl: string;
      orderId: string;
    }
  | {
      op: "verify";
      gateway: "zarinpal" | "idpay";
      merchant: string;
      sandbox: boolean;
      amountToman: number;
      authority: string;
      orderId: string;
    };

export type PayResponse =
  | { ok: true; op: "request"; url: string; ref: string }
  | { ok: true; op: "verify"; ref: string }
  | { ok: false; error: string };

function tomanToRial(toman: number) {
  return Math.round(toman * 10);
}

async function postJson(url: string, body: unknown, headers?: HeadersInit) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const text = await res.text();
  let json: unknown = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  return { status: res.status, json };
}

export async function runPay(input: PayRequest): Promise<PayResponse> {
  const amount = input.amountToman;
  if (!Number.isFinite(amount) || amount < 1000 || amount > 100_000_000) {
    return { ok: false, error: "مبلغ خارج از محدوده درگاه است." };
  }
  if (!input.merchant.trim()) return { ok: false, error: "کلید درگاه خالی است." };
  try {
    if (input.gateway === "zarinpal") {
      const root = input.sandbox ? "https://sandbox.zarinpal.com" : "https://payment.zarinpal.com";
      if (input.op === "request") {
        let callback: URL;
        try {
          callback = new URL(input.callbackUrl);
        } catch {
          return { ok: false, error: "آدرس بازگشت معتبر نیست." };
        }
        if (callback.protocol !== "http:" && callback.protocol !== "https:") {
          return { ok: false, error: "آدرس بازگشت معتبر نیست." };
        }
        const { json } = await postJson(`${root}/pg/v4/payment/request.json`, {
          merchant_id: input.merchant.trim(),
          amount: tomanToRial(amount),
          callback_url: callback.toString(),
          description: input.description.slice(0, 180) || "خرید سرویس",
          metadata: { order_id: input.orderId },
        });
        const data = (json as { data?: { code?: number; authority?: string }; errors?: { message?: string } })?.data;
        const errors = (json as { errors?: { message?: string } })?.errors;
        if (data?.code === 100 && data.authority) {
          const payHost = input.sandbox ? "https://sandbox.zarinpal.com/pg/StartPay/" : "https://www.zarinpal.com/pg/StartPay/";
          return { ok: true, op: "request", url: `${payHost}${data.authority}`, ref: data.authority };
        }
        return { ok: false, error: errors?.message || "زرین‌پال لینک نساخت." };
      }
      const { json } = await postJson(`${root}/pg/v4/payment/verify.json`, {
        merchant_id: input.merchant.trim(),
        amount: tomanToRial(amount),
        authority: input.authority,
      });
      const data = (json as { data?: { code?: number; ref_id?: number } })?.data;
      if (data?.code === 100 || data?.code === 101) {
        return { ok: true, op: "verify", ref: String(data.ref_id ?? input.authority) };
      }
      return { ok: false, error: "تایید زرین‌پال ناموفق بود." };
    }

    const headers = {
      "X-API-KEY": input.merchant.trim(),
      "X-SANDBOX": input.sandbox ? "1" : "0",
    };
    if (input.op === "request") {
      const { status, json } = await postJson(
        "https://api.idpay.ir/v1.1/payment",
        {
          order_id: input.orderId,
          amount: tomanToRial(amount),
          callback: input.callbackUrl,
          desc: input.description.slice(0, 180) || "خرید سرویس",
        },
        headers,
      );
      const body = json as { id?: string; link?: string; error_message?: string };
      if ((status === 201 || status === 200) && body?.link && body.id) {
        return { ok: true, op: "request", url: body.link, ref: body.id };
      }
      return { ok: false, error: body?.error_message || "آیدی‌پی لینک نساخت." };
    }
    const { json } = await postJson(
      "https://api.idpay.ir/v1.1/payment/verify",
      { id: input.authority, order_id: input.orderId },
      headers,
    );
    const body = json as { status?: number; track_id?: number; error_message?: string };
    if (body?.status === 100 || body?.status === 101) {
      return { ok: true, op: "verify", ref: String(body.track_id ?? input.authority) };
    }
    return { ok: false, error: body?.error_message || "تایید آیدی‌پی ناموفق بود." };
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (/abort|timeout/i.test(message)) return { ok: false, error: "درگاه پاسخ نداد." };
    return { ok: false, error: "ارتباط با درگاه برقرار نشد." };
  }
}
