import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Profile } from "@/lib/navand/types";
import { applyPalette, resolvePalette } from "@/lib/navand/themes";

type VaultState = {
  profiles: Profile[];
  themeId: string;
  hue: number;
  add: (items: Profile[]) => number;
  remove: (id: string) => void;
  rename: (id: string, name: string) => void;
  setTheme: (themeId: string) => void;
  setHue: (hue: number) => void;
};

export const useVault = create<VaultState>()(
  persist(
    (set, get) => ({
      profiles: [],
      themeId: "mes",
      hue: 22,
      add: (items) => {
        const have = new Set(get().profiles.map((item) => item.raw));
        const fresh = items.filter((item) => item.raw && !have.has(item.raw));
        if (!fresh.length) return 0;
        set({ profiles: [...fresh, ...get().profiles] });
        return fresh.length;
      },
      remove: (id) => set({ profiles: get().profiles.filter((item) => item.id !== id) }),
      rename: (id, name) =>
        set({
          profiles: get().profiles.map((item) => (item.id === id ? { ...item, name: name.trim() || item.name } : item)),
        }),
      setTheme: (themeId) => set({ themeId }),
      setHue: (hue) => set({ hue, themeId: "custom" }),
    }),
    {
      name: "navand-vault-v1",
      version: 1,
      partialize: (state) => ({ profiles: state.profiles, themeId: state.themeId, hue: state.hue }),
    },
  ),
);

export function useHydrated() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const finish = () => setReady(true);
    if (useVault.persist.hasHydrated()) finish();
    return useVault.persist.onFinishHydration(finish);
  }, []);
  return ready;
}

export function useApplyTheme() {
  const themeId = useVault((s) => s.themeId);
  const hue = useVault((s) => s.hue);
  const ready = useHydrated();
  useEffect(() => {
    if (!ready) return;
    applyPalette(resolvePalette(themeId, hue));
  }, [ready, themeId, hue]);
}
