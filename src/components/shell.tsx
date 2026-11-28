import { Link, useRouterState } from "@tanstack/react-router";
import {
  CreditCard,
  LayoutDashboard,
  Megaphone,
  MessageCircle,
  Receipt,
  Server,
  Settings,
  Users,
  Boxes,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/components/ui";
import { faNum } from "@/lib/format";
import { useHydrated, useShop } from "@/lib/store";

const NAV = [
  { to: "/", label: "پیشخوان", icon: LayoutDashboard },
  { to: "/bot", label: "ربات زنده", icon: MessageCircle },
  { to: "/plans", label: "پلن‌ها", icon: Boxes },
  { to: "/panels", label: "پنل‌ها", icon: Server },
  { to: "/orders", label: "سفارش‌ها", icon: Receipt },
  { to: "/users", label: "کاربران", icon: Users },
  { to: "/broadcast", label: "پیام همگانی", icon: Megaphone },
  { to: "/gateways", label: "درگاه پرداخت", icon: CreditCard },
  { to: "/settings", label: "تنظیمات", icon: Settings },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const ready = useHydrated();
  const pending = useShop((s) => s.orders.filter((o) => o.status === "pending").length);
  const tickets = useShop((s) => s.tickets.filter((t) => t.open).length);
  const badge = ready ? pending + tickets : 0;

  return (
    <div className="min-h-screen bg-bg text-fg">
      <aside className="fixed inset-y-0 right-0 z-20 hidden w-sidebar flex-col border-l border-border bg-surface md:flex">
        <div className="border-b border-border px-4 py-5">
          <div className="flex items-center gap-2">
            <span className="size-3 rotate-45 border-2 border-primary" aria-hidden="true" />
            <p className="text-lg font-extrabold">کیمیالاین</p>
          </div>
          <p className="mt-1 text-xs text-muted">ربات فروش کانفیگ</p>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {NAV.map((item) => (
            <NavLink key={item.to} {...item} path={path} badge={item.to === "/orders" ? badge : 0} />
          ))}
        </nav>
      </aside>
      <div className="md:pr-sidebar">
        <header className="sticky top-0 z-10 border-b border-border bg-bg/95 backdrop-blur md:hidden">
          <div className="flex items-center gap-2 px-4 py-3">
            <span className="size-2.5 rotate-45 border-2 border-primary" aria-hidden="true" />
            <p className="font-extrabold">کیمیالاین</p>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-3">
            {NAV.map((item) => (
              <NavLink key={item.to} {...item} path={path} badge={item.to === "/orders" ? badge : 0} compact />
            ))}
          </nav>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-5 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}

function NavLink({
  to,
  label,
  icon: Icon,
  path,
  badge,
  compact,
}: {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  path: string;
  badge: number;
  compact?: boolean;
}) {
  const active = to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);
  return (
    <Link
      to={to}
      className={cn(
        "flex min-h-11 items-center gap-2 rounded-md px-3 text-sm whitespace-nowrap",
        active ? "bg-primary font-bold text-primary-fg" : "text-muted hover:bg-surface-2 hover:text-fg",
        compact && "shrink-0",
      )}
    >
      <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{label}</span>
      {badge > 0 ? (
        <span className={cn("ms-auto rounded-sm px-1.5 text-xs font-bold", active ? "bg-primary-fg text-primary" : "bg-danger text-fg")}>
          {faNum(badge)}
        </span>
      ) : null}
    </Link>
  );
}
