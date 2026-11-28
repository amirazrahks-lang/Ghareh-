import { toast } from "sonner";
import { useEffect, useRef, useState } from "react";
import { richHtml } from "@/lib/format";
import { REPLY_KEYS } from "@/lib/engine";
import { runEffect } from "@/lib/checkout";
import { useShop } from "@/lib/store";
import type { BotButton, BtnStyle, Msg } from "@/lib/types";
import { cn } from "@/components/ui";

export function tgBtnClass(style: BtnStyle) {
  if (style === "primary") return "bg-info text-fg";
  if (style === "success") return "bg-accent text-fg";
  if (style === "danger") return "bg-danger text-fg";
  return "border border-border bg-bg text-info";
}

export function InlineButtons({
  rows,
  onPress,
}: {
  rows: BotButton[][];
  onPress?: (button: BotButton) => void;
}) {
  return (
    <div className="mt-2 grid gap-1">
      {rows.map((row, index) => (
        <div key={index} className={cn("grid gap-1", row.length === 2 ? "grid-cols-2" : row.length >= 3 ? "grid-cols-3" : "grid-cols-1")}>
          {row.map((button) => (
            <button
              key={`${button.text}-${button.data}`}
              type="button"
              onClick={() => onPress?.(button)}
              className={cn("min-h-11 rounded-md px-2 text-xs font-bold", tgBtnClass(button.style))}
            >
              {button.text}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Bubble({ message, onPress }: { message: Msg; onPress?: (button: BotButton) => void }) {
  const mine = message.from === "user";
  return (
    <div className={cn("flex", mine ? "justify-start" : "justify-end")}>
      <div className={cn("max-w-sm rounded-lg px-3 py-2 text-sm", mine ? "bg-primary text-primary-fg" : "bg-surface-2 text-fg")}>
        {mine ? (
          <p className="whitespace-pre-wrap break-words">{message.text}</p>
        ) : (
          <div className="tg-html whitespace-pre-wrap break-words" dangerouslySetInnerHTML={{ __html: richHtml(message.text) }} />
        )}
        {message.meter && message.meter.total > 0 ? (
          <div className="mt-2">
            <div className="h-1.5 overflow-hidden rounded-sm bg-bg">
              <div
                className="h-full bg-primary"
                style={{ width: `${Math.min(100, (message.meter.used / message.meter.total) * 100)}%` }}
              />
            </div>
          </div>
        ) : null}
        {message.buttons?.length ? <InlineButtons rows={message.buttons} onPress={onPress} /> : null}
      </div>
    </div>
  );
}

export function Phone({
  title,
  messages,
  interactive = true,
  placeholder,
}: {
  title: string;
  messages: Msg[];
  interactive?: boolean;
  placeholder?: string;
}) {
  const endRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState("");
  const busy = useShop((s) => s.sim.busy);
  const shopName = useShop((s) => s.bot.shopName);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length, busy]);

  function sendText(text: string) {
    const effect = useShop.getState().apply({ type: "text", text });
    void runEffect(effect);
  }

  function onPress(button: BotButton) {
    if (!interactive) {
      toast("در پیش‌نمایش سازنده است. بعد از ارسال، داخل ربات کار می‌کند.");
      return;
    }
    if (button.kind === "url") {
      window.open(button.data, "_blank", "noopener,noreferrer");
      return;
    }
    if (button.data.startsWith("copy:") || button.data.startsWith("copycode:")) {
      const shop = useShop.getState();
      const user = shop.users.find((u) => u.id === shop.simUserId);
      const link = button.data.startsWith("copycode:")
        ? button.data.slice(9)
        : user?.services.find((s) => s.id === button.data.slice(5))?.subLink;
      if (link) {
        void navigator.clipboard?.writeText(link);
        toast.success("کپی شد");
      }
      return;
    }
    const effect = useShop.getState().apply({ type: "callback", data: button.data });
    void runEffect(effect);
  }

  return (
    <div className="flex h-phone max-w-md flex-col overflow-hidden rounded-lg border border-border bg-bg">
      <header className="flex items-center justify-between border-b border-border bg-surface px-3 py-3">
        <div>
          <p className="font-extrabold">{title || shopName}</p>
          <p className="text-xs text-accent">{busy ? "در حال صدور" : "آنلاین"}</p>
        </div>
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
        {messages.map((message) => (
          <Bubble key={message.id} message={message} onPress={onPress} />
        ))}
        <div ref={endRef} />
      </div>
      {interactive ? (
        <div className="border-t border-border bg-surface p-2">
          <div className="mb-2 grid gap-1">
            {REPLY_KEYS.map((row) => (
              <div key={row.join()} className={cn("grid gap-1", row.length > 1 ? "grid-cols-2" : "grid-cols-1")}>
                {row.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => sendText(key)}
                    className="min-h-11 rounded-md bg-surface-2 px-2 text-xs text-fg"
                  >
                    {key}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const text = draft.trim();
              if (!text) return;
              setDraft("");
              sendText(text);
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={placeholder ?? "پیام"}
              className="min-h-11 min-w-0 flex-1 rounded-md border border-border bg-bg px-3 text-sm outline-none focus:border-primary"
            />
            <button type="submit" className="min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg">
              ارسال
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
