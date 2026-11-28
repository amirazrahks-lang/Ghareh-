import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { dayKey, faDay, faNum } from "@/lib/format";
import type { Order } from "@/lib/types";

export function SalesChart({ orders }: { orders: Order[] }) {
  const points = Array.from({ length: 14 }, (_, index) => {
    const day = new Date();
    day.setHours(12, 0, 0, 0);
    day.setDate(day.getDate() - (13 - index));
    const key = dayKey(day);
    const sum = orders
      .filter((order) => order.status === "delivered" && dayKey(new Date(order.createdAt)) === key)
      .reduce((total, order) => total + order.amount, 0);
    return { label: faDay(day), sum };
  });
  const has = points.some((point) => point.sum > 0);

  return (
    <div className="h-56 w-full" dir="ltr">
      {has ? (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={points} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <XAxis dataKey="label" tick={{ fill: "var(--color-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip
              formatter={(value) => [`${faNum(Number(value))} تومان`, "فروش"]}
              contentStyle={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: 12,
                color: "var(--color-fg)",
              }}
            />
            <Area dataKey="sum" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.18} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-sm text-muted" dir="rtl">
          در این ۱۴ روز فروشی ثبت نشده.
        </p>
      )}
    </div>
  );
}
