import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { reduce, type ShopEvent, type Effect } from "@/lib/engine";
import { createSeed } from "@/lib/seed";
import type { ShopData } from "@/lib/types";

type Shop = ShopData & {
  apply: (event: ShopEvent) => Effect | undefined;
  resetDemo: () => void;
};

function snapshot(s: Shop): ShopData {
  return {
    bot: s.bot,
    panels: s.panels,
    plans: s.plans,
    users: s.users,
    orders: s.orders,
    tickets: s.tickets,
    discounts: s.discounts,
    gateways: s.gateways,
    broadcast: s.broadcast,
    simUserId: s.simUserId,
    sim: s.sim,
  };
}

export const useShop = create<Shop>()(
  persist(
    (set, get) => ({
      ...createSeed(),
      apply: (event) => {
        const result = reduce(snapshot(get()), event);
        set(result.shop);
        return result.effect;
      },
      resetDemo: () => set(createSeed()),
    }),
    {
      name: "kimia-line-v1",
      version: 1,
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Partial<ShopData>;
        const base = current;
        return {
          ...base,
          ...saved,
          bot: { ...base.bot, ...saved.bot },
          gateways: {
            zarinpal: { ...base.gateways.zarinpal, ...saved.gateways?.zarinpal },
            idpay: { ...base.gateways.idpay, ...saved.gateways?.idpay },
            card: { ...base.gateways.card, ...saved.gateways?.card },
            crypto: { ...base.gateways.crypto, ...saved.gateways?.crypto },
          },
          broadcast: { ...base.broadcast, ...saved.broadcast },
          sim: { ...base.sim, ...saved.sim },
        };
      },
    },
  ),
);

export function useHydrated() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const finish = () => setReady(true);
    if (useShop.persist.hasHydrated()) finish();
    return useShop.persist.onFinishHydration(finish);
  }, []);
  return ready;
}
