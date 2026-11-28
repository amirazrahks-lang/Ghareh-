import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Building2,
  Cable,
  Check,
  Hexagon,
  KeyRound,
  Layers,
  Paintbrush,
  Plus,
  Shield,
  Waypoints,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/components/ui";
import { GUIDES } from "@/lib/navand/guides";
import { buildCisco, buildL2tp, fileNameFor, parseBundle, SAMPLES } from "@/lib/navand/parse";
import { fetchSubscription } from "@/lib/navand/sub";
import { useApplyTheme, useHydrated, useVault } from "@/lib/navand/store";
import { PRESETS, resolvePalette } from "@/lib/navand/themes";
import { FAMILIES, type Family, type Profile, type ViewId } from "@/lib/navand/types";

const ICONS = {
  v2ray: Waypoints,
  wireguard: Shield,
  amnezia: Hexagon,
  openvpn: KeyRound,
  l2tp: Cable,
  cisco: Building2,
} as const;

const VIEWS: { id: ViewId; label: string; icon: typeof Layers }[] = [
  { id: "vault", label: "پوشه", icon: Layers },
  { id: "add", label: "افزودن", icon: Plus },
  { id: "guide", label: "آموزش", icon: BookOpen },
  { id: "look", label: "رنگ", icon: Paintbrush },
];

function faNum(value: number) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

async function copyText(value: string) {
  await navigator.clipboard.writeText(value);
  toast.success("کپی شد");
}

function downloadText(name: string, value: string) {
  const blob = new Blob([value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

export function NavandApp() {
  const ready = useHydrated();
  useApplyTheme();
  const profiles = useVault((s) => s.profiles);
  const add = useVault((s) => s.add);
  const remove = useVault((s) => s.remove);
  const rename = useVault((s) => s.rename);
  const themeId = useVault((s) => s.themeId);
  const hue = useVault((s) => s.hue);
  const setTheme = useVault((s) => s.setTheme);
  const setHue = useVault((s) => s.setHue);

  const [view, setView] = useState<ViewId>("vault");
  const [family, setFamily] = useState<Family>("v2ray");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = profiles.filter((item) => {
    if (item.family !== family) return false;
    const hay = `${item.name} ${item.endpoint} ${item.protocol}`.toLowerCase();
    return hay.includes(query.trim().toLowerCase());
  });
  const open = profiles.find((item) => item.id === openId) ?? null;

  return (
    <div className="shell">
      <aside className="fixed inset-x-0 bottom-0 z-30 order-2 border-t border-border bg-surface md:static md:inset-auto md:z-auto md:order-1 md:min-h-screen md:border-t-0 md:border-l">
        <div className="hidden items-center gap-3 px-5 py-6 md:flex">
          <span className="diamond" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold tracking-widest text-muted">NAVAND</p>
            <p className="text-lg font-extrabold leading-none">نوند</p>
          </div>
        </div>
        <nav className="dock-pad grid grid-cols-4 gap-1 px-2 py-2 md:flex md:flex-col md:px-3" aria-label="بخش‌ها">
          {VIEWS.map((item) => {
            const Icon = item.icon;
            const on = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={cn(
                  "flex min-h-12 flex-col items-center justify-center gap-1 rounded-md text-xs font-bold md:min-h-11 md:flex-row md:justify-start md:px-3 md:text-sm",
                  on ? "bg-primary text-primary-fg" : "text-muted",
                )}
                onClick={() => setView(item.id)}
              >
                <Icon className="size-5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="order-1 flex min-w-0 flex-1 flex-col gap-5 px-4 pt-5 pb-28 md:order-2 md:px-8 md:py-8 md:pb-8">
        <header className="rise flex items-end justify-between gap-3 md:hidden">
          <div className="flex items-center gap-3">
            <span className="diamond" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tracking-widest text-muted">NAVAND</p>
              <h1 className="text-3xl font-extrabold leading-none">نوند</h1>
            </div>
          </div>
          <p className="text-sm text-muted">{ready ? `${faNum(profiles.length)} کانفیگ` : "…"}</p>
        </header>

        {view === "vault" ? (
          <Vault
            ready={ready}
            family={family}
            setFamily={setFamily}
            query={query}
            setQuery={setQuery}
            profiles={profiles}
            visible={visible}
            onOpen={setOpenId}
            onAdd={() => setView("add")}
          />
        ) : null}
        {view === "add" ? (
          <AddPane
            onSaved={(items) => {
              const count = add(items);
              if (!count) {
                toast("این‌ها را قبلاً ذخیره کرده بودی");
                return;
              }
              setFamily(items[0].family);
              setView("vault");
              setOpenId(items[0].id);
              toast.success(`${faNum(count)} کانفیگ به پوشه اضافه شد`);
            }}
          />
        ) : null}
        {view === "guide" ? <GuidePane /> : null}
        {view === "look" ? <LookPane themeId={themeId} hue={hue} setTheme={setTheme} setHue={setHue} /> : null}
      </main>

      <ProfileSheet
        profile={open}
        onClose={() => setOpenId(null)}
        onRemove={(id) => {
          remove(id);
          setOpenId(null);
        }}
        onRename={rename}
      />
    </div>
  );
}

function Vault({
  ready,
  family,
  setFamily,
  query,
  setQuery,
  profiles,
  visible,
  onOpen,
  onAdd,
}: {
  ready: boolean;
  family: Family;
  setFamily: (family: Family) => void;
  query: string;
  setQuery: (value: string) => void;
  profiles: Profile[];
  visible: Profile[];
  onOpen: (id: string) => void;
  onAdd: () => void;
}) {
  const current = FAMILIES.find((item) => item.id === family)!;
  return (
    <section className="flex flex-col gap-4">
      <div className="rise rise-2 hidden md:block">
        <h1 className="text-3xl font-extrabold">پوشهٔ کانفیگ</h1>
        <p className="mt-1 text-sm text-muted">هر پروتکل تب خودش را دارد. کانفیگ سالم را برای برنامهٔ همان پروتکل می‌فرستی.</p>
      </div>
      <div className="rise rise-2 grid grid-cols-3 gap-2" role="tablist" aria-label="پروتکل‌ها">
        {FAMILIES.map((item) => {
          const Icon = ICONS[item.id];
          const on = item.id === family;
          const count = profiles.filter((profile) => profile.family === item.id).length;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={on}
              className={cn(
                "flex min-h-16 flex-col items-start justify-between rounded-lg border px-3 py-2 text-right transition-colors",
                on ? "border-primary bg-surface-2" : "border-border bg-surface",
              )}
              onClick={() => setFamily(item.id)}
            >
              <Icon className={cn("size-4", on ? "text-primary" : "text-muted")} aria-hidden="true" />
              <span className="mt-2 block text-sm font-extrabold">{item.label}</span>
              <span className="text-xs text-muted">{ready ? faNum(count) : "…"}</span>
            </button>
          );
        })}
      </div>
      <label className="block">
        <span className="sr-only">جستجو</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={`جستجو در ${current.label}`}
          className="min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm outline-none"
        />
      </label>
      {!ready ? (
        <p className="rounded-lg border border-border bg-surface px-4 py-6 text-sm text-muted">پوشه دارد باز می‌شود…</p>
      ) : visible.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border px-4 py-8">
          <p className="font-bold">در {current.label} چیزی نیست</p>
          <p className="mt-1 text-sm text-muted">{current.hint}. کانفیگ واقعی را بچسبان تا ساختارش بررسی شود.</p>
          <button type="button" className="mt-4 min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg" onClick={onAdd}>
            افزودن کانفیگ
          </button>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {visible.map((item, index) => (
            <li key={item.id} className="rise" style={{ animationDelay: `${Math.min(index, 6) * 40}ms` }}>
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg border border-border bg-surface px-3 py-3 text-right"
                onClick={() => onOpen(item.id)}
              >
                <span className={cn("size-2.5 shrink-0 rounded-full", item.issues.length ? "border border-muted" : "bg-primary")} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">{item.name}</span>
                  <span className="block truncate font-mono text-xs text-muted" dir="ltr">
                    {item.protocol} · {item.endpoint}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function AddPane({ onSaved }: { onSaved: (items: Profile[]) => void }) {
  const [mode, setMode] = useState<"text" | "l2tp" | "cisco">("text");
  const [text, setText] = useState("");
  const [sub, setSub] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState<Profile[]>([]);
  const [camera, setCamera] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: "",
    server: "",
    username: "",
    password: "",
    psk: "",
    ipsecId: "",
    group: "",
    client: "anyconnect",
  });

  function stage(items: Profile[]) {
    setPreview(items);
    const bad = items.filter((item) => item.issues.length).length;
    setNote(bad ? `${faNum(items.length)} تا خوانده شد، ${faNum(bad)} تا ناقص است.` : `${faNum(items.length)} تا سالم خوانده شد.`);
  }

  function readText(value: string) {
    const items = parseBundle(value);
    if (!items.length) {
      setPreview([]);
      setNote("متنی برای خواندن نیست.");
      return;
    }
    stage(items);
  }

  async function loadSub() {
    setBusy(true);
    setNote("");
    try {
      const result = await fetchSubscription({ data: { url: sub } });
      if (!result.ok) {
        setNote(result.error);
        return;
      }
      readText(result.body);
    } catch {
      setNote("گرفتن اشتراک ممکن نشد.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="rise">
        <h1 className="text-3xl font-extrabold">افزودن</h1>
        <p className="mt-1 text-sm text-muted">لینک، اشتراک، فایل conf یا ovpn، یا فرم L2TP و سیسکو.</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            ["text", "متن و فایل"],
            ["l2tp", "فرم L2TP"],
            ["cisco", "فرم سیسکو"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={cn(
              "min-h-11 rounded-md border px-2 text-sm font-bold",
              mode === id ? "border-primary bg-primary text-primary-fg" : "border-border bg-surface",
            )}
            onClick={() => {
              setMode(id);
              setPreview([]);
              setNote("");
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "text" ? (
        <>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="vless://  یا vmess://  یا فایل وایرگارد را اینجا بچسبان"
            className="min-h-40 w-full rounded-lg border border-border bg-surface p-3 font-mono text-sm outline-none"
            dir="ltr"
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" className="min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg" onClick={() => readText(text)}>
              خواندن
            </button>
            <button type="button" className="min-h-11 rounded-md border border-border bg-surface px-4 text-sm font-bold" onClick={() => fileRef.current?.click()}>
              فایل
            </button>
            <button type="button" className="min-h-11 rounded-md border border-border bg-surface px-4 text-sm font-bold" onClick={() => setCamera(true)}>
              دوربین QR
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".conf,.ovpn,.txt,.vpn,text/plain,image/*"
            className="hidden"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file) return;
              if (file.type.startsWith("image/")) {
                const value = await decodeQrFile(file);
                if (!value) {
                  setNote("در این تصویر QR خوانا نبود.");
                  return;
                }
                setText(value);
                readText(value);
                return;
              }
              const value = await file.text();
              setText(value);
              readText(value);
            }}
          />
          <div className="flex flex-wrap gap-2">
            {SAMPLES.map((sample) => (
              <button
                key={sample.label}
                type="button"
                className="min-h-11 rounded-md border border-border px-3 text-xs font-bold text-muted"
                onClick={() => {
                  setText(sample.text);
                  readText(sample.text);
                }}
              >
                {sample.label}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="text-sm font-bold">اشتراک</p>
            <p className="mt-1 text-xs text-muted">آدرس http ساب را بده تا لینک‌های داخلش جدا شوند.</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                value={sub}
                onChange={(event) => setSub(event.target.value)}
                placeholder="https://"
                className="min-h-11 w-full rounded-md border border-border bg-bg px-3 font-mono text-sm outline-none"
                dir="ltr"
              />
              <button type="button" className="min-h-11 shrink-0 rounded-md bg-surface-2 px-4 text-sm font-bold" disabled={busy} onClick={loadSub}>
                {busy ? "در حال گرفتن" : "گرفتن"}
              </button>
            </div>
          </div>
          {camera ? <QrCamera onClose={() => setCamera(false)} onText={(value) => { setCamera(false); setText(value); readText(value); }} /> : null}
        </>
      ) : null}

      {mode !== "text" ? (
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            const item =
              mode === "l2tp"
                ? buildL2tp(form)
                : buildCisco(form);
            stage([item]);
          }}
        >
          <Field label="نام دلخواه" value={form.name} onChange={(name) => setForm({ ...form, name })} />
          <Field label="سرور" value={form.server} onChange={(server) => setForm({ ...form, server })} ltr />
          <Field label="نام کاربری" value={form.username} onChange={(username) => setForm({ ...form, username })} ltr />
          <Field label="رمز" value={form.password} onChange={(password) => setForm({ ...form, password })} ltr secret />
          {mode === "l2tp" ? (
            <>
              <Field label="کلید IPsec" value={form.psk} onChange={(psk) => setForm({ ...form, psk })} ltr secret />
              <Field label="شناسه IPsec، اگر لازم است" value={form.ipsecId} onChange={(ipsecId) => setForm({ ...form, ipsecId })} ltr />
            </>
          ) : (
            <>
              <Field label="گروه" value={form.group} onChange={(group) => setForm({ ...form, group })} />
              <label className="block text-sm font-bold">
                کلاینت
                <select
                  value={form.client}
                  onChange={(event) => setForm({ ...form, client: event.target.value })}
                  className="mt-1 min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm font-normal"
                >
                  <option value="anyconnect">Cisco Secure Client</option>
                  <option value="openconnect">OpenConnect</option>
                </select>
              </label>
            </>
          )}
          <button type="submit" className="min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg">
            بررسی فرم
          </button>
        </form>
      ) : null}

      {note ? <p className="text-sm text-muted">{note}</p> : null}
      {preview.length ? (
        <div className="flex flex-col gap-2">
          {preview.slice(0, 8).map((item) => (
            <article key={item.raw.slice(0, 80) + item.protocol} className="rounded-lg border border-border bg-surface px-3 py-3">
              <p className="font-bold">{item.name}</p>
              <p className="font-mono text-xs text-muted" dir="ltr">
                {item.protocol} · {item.endpoint}
              </p>
              {item.issues[0] ? <p className="mt-1 text-xs text-muted">{item.issues[0]}</p> : null}
            </article>
          ))}
          {preview.length > 8 ? <p className="text-xs text-muted">و {faNum(preview.length - 8)} تای دیگر</p> : null}
          <button type="button" className="min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg" onClick={() => onSaved(preview)}>
            ذخیره در پوشه
          </button>
        </div>
      ) : null}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  ltr,
  secret,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  ltr?: boolean;
  secret?: boolean;
}) {
  return (
    <label className="block text-sm font-bold">
      {label}
      <input
        value={value}
        type={secret ? "password" : "text"}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm font-normal outline-none"
        dir={ltr ? "ltr" : undefined}
        autoComplete="off"
      />
    </label>
  );
}

function GuidePane() {
  return (
    <section className="flex flex-col gap-3">
      <div className="rise">
        <h1 className="text-3xl font-extrabold">آموزش نصب</h1>
        <p className="mt-1 text-sm text-muted">اول خود نوند، بعد موتور هر پروتکل روی اندروید.</p>
      </div>
      {GUIDES.map((guide) => (
        <details key={guide.id} className="rounded-lg border border-border bg-surface" open={guide.id === "app"}>
          <summary className="min-h-12 cursor-pointer list-none px-4 py-3 font-extrabold">{guide.title}</summary>
          <ol className="flex flex-col gap-3 border-t border-border px-4 py-4">
            {guide.steps.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm text-muted">
                <span className="font-extrabold text-primary">{faNum(index + 1)}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </section>
  );
}

function LookPane({
  themeId,
  hue,
  setTheme,
  setHue,
}: {
  themeId: string;
  hue: number;
  setTheme: (id: string) => void;
  setHue: (hue: number) => void;
}) {
  const custom = resolvePalette("custom", hue);
  return (
    <section className="flex flex-col gap-4">
      <div className="rise">
        <h1 className="text-3xl font-extrabold">رنگ</h1>
        <p className="mt-1 text-sm text-muted">یکی از جوهرها، یا فام خودت. روی همین دستگاه می‌ماند.</p>
      </div>
      <div className="grid gap-2">
        {PRESETS.map((palette) => (
          <button
            key={palette.id}
            type="button"
            className={cn(
              "flex min-h-16 items-center justify-between rounded-lg border px-3",
              themeId === palette.id ? "border-primary" : "border-border",
            )}
            onClick={() => setTheme(palette.id)}
          >
            <span className="font-extrabold">{palette.name}</span>
            <span className="flex items-center gap-2">
              <Swatch color={palette.bg} />
              <Swatch color={palette.surface} />
              <Swatch color={palette.primary} />
              {themeId === palette.id ? <Check className="size-4 text-primary" aria-hidden="true" /> : null}
            </span>
          </button>
        ))}
        <div className={cn("rounded-lg border px-3 py-3", themeId === "custom" ? "border-primary" : "border-border")}>
          <div className="flex items-center justify-between">
            <p className="font-extrabold">فام سفارشی</p>
            <span className="flex gap-2">
              <Swatch color={custom.bg} />
              <Swatch color={custom.primary} />
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            value={hue}
            aria-label="فام رنگ"
            className="hue mt-3 w-full"
            onChange={(event) => setHue(Number(event.target.value))}
          />
        </div>
      </div>
    </section>
  );
}

function Swatch({ color }: { color: string }) {
  return <span className="size-5 rounded-full border border-border" style={{ background: color }} />;
}

function ProfileSheet({
  profile,
  onClose,
  onRemove,
  onRename,
}: {
  profile: Profile | null;
  onClose: () => void;
  onRemove: (id: string) => void;
  onRename: (id: string, name: string) => void;
}) {
  const [current, setCurrent] = useState<Profile | null>(profile);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    if (profile) {
      setCurrent(profile);
      setName(profile.name);
      const id = requestAnimationFrame(() => setOpen(true));
      return () => cancelAnimationFrame(id);
    }
    setOpen(false);
  }, [profile]);

  if (!current) return null;
  const healthy = current.issues.length === 0;

  return (
    <div className={cn("fixed inset-0 z-40", open ? "" : "pointer-events-none")}>
      <button type="button" className={cn("no-press absolute inset-0 bg-bg/70 transition-opacity duration-200", open ? "opacity-100" : "opacity-0")} aria-label="بستن" onClick={onClose} />
      <div
        className={cn("sheet absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-2xl flex-col gap-4 rounded-t-lg border border-border bg-surface px-4 pt-4", open && "open")}
        onTransitionEnd={() => {
          if (!profile) setCurrent(null);
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-primary">{healthy ? "ساختار سالم" : "ناقص"}</p>
            <p className="truncate font-mono text-xs text-muted" dir="ltr">
              {current.protocol} · {current.endpoint}
            </p>
          </div>
          <button type="button" className="flex size-11 items-center justify-center rounded-md border border-border" onClick={onClose} aria-label="بستن برگه">
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <label className="block text-sm font-bold">
          نام
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            onBlur={() => onRename(current.id, name)}
            className="mt-1 min-h-11 w-full rounded-md border border-border bg-bg px-3 text-sm font-normal outline-none"
          />
        </label>
        {current.issues.length ? (
          <ul className="flex flex-col gap-1 text-sm text-muted">
            {current.issues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">آمادهٔ فرستادن به کلاینت این پروتکل. خود تونل را همان برنامه باز می‌کند.</p>
        )}
        <dl className="grid grid-cols-2 gap-2">
          {current.facts.map((item) => (
            <div key={item.label} className="rounded-md bg-bg px-3 py-2">
              <dt className="text-xs text-muted">{item.label}</dt>
              <dd className="truncate text-sm font-bold" dir="ltr">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
        {current.raw.length <= 1200 ? <QrBlock text={current.raw} /> : <p className="text-xs text-muted">این فایل برای QR بلند است. دانلود یا فرستادن را بزن.</p>}
        <div className="flex flex-wrap gap-2">
          <button type="button" className="min-h-11 rounded-md bg-primary px-4 text-sm font-bold text-primary-fg" onClick={() => shareProfile(current)}>
            فرستادن به برنامه
          </button>
          <button type="button" className="min-h-11 rounded-md border border-border px-4 text-sm font-bold" onClick={() => copyText(current.raw)}>
            کپی
          </button>
          <button
            type="button"
            className="min-h-11 rounded-md border border-border px-4 text-sm font-bold"
            onClick={() => downloadText(fileNameFor(current), current.raw)}
          >
            دانلود
          </button>
          <button type="button" className="min-h-11 rounded-md px-4 text-sm font-bold text-muted" onClick={() => onRemove(current.id)}>
            حذف
          </button>
        </div>
      </div>
    </div>
  );
}

async function shareProfile(profile: Profile) {
  const name = fileNameFor(profile);
  const file = new File([profile.raw], name, { type: "text/plain" });
  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: profile.name });
      return;
    }
    if (navigator.share) {
      await navigator.share({ title: profile.name, text: profile.raw });
      return;
    }
  } catch {
    return;
  }
  await copyText(profile.raw);
}

function QrBlock({ text }: { text: string }) {
  const [url, setUrl] = useState("");
  const [fail, setFail] = useState(false);
  useEffect(() => {
    let live = true;
    const fg = getComputedStyle(document.documentElement).getPropertyValue("--color-fg").trim() || "#14110e";
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim() || "#f4efe6";
    import("qrcode")
      .then((mod) => mod.default.toDataURL(text, { margin: 1, width: 280, errorCorrectionLevel: "L", color: { dark: fg, light: bg } }))
      .then((data) => {
        if (live) setUrl(data);
      })
      .catch(() => {
        if (live) setFail(true);
      });
    return () => {
      live = false;
    };
  }, [text]);
  if (fail) return <p className="text-xs text-muted">QR ساخته نشد. کپی را بزن.</p>;
  if (!url) return <p className="text-xs text-muted">ساخت QR…</p>;
  return <img src={url} alt="کد QR کانفیگ" className="mx-auto w-52 rounded-md border border-border" />;
}

function QrCamera({ onClose, onText }: { onClose: () => void; onText: (value: string) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [note, setNote] = useState("دوربین را روی QR بگیر.");

  const onTextRef = useRef(onText);
  onTextRef.current = onText;

  useEffect(() => {
    let stop = false;
    let stream: MediaStream | null = null;
    let timer = 0;
    const video = videoRef.current;
    const Detector = (
      globalThis as {
        BarcodeDetector?: new (opts: { formats: string[] }) => {
          detect: (source: HTMLVideoElement) => Promise<{ rawValue?: string }[]>;
        };
      }
    ).BarcodeDetector;

    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
        if (!video || stop) {
          stream?.getTracks().forEach((track) => track.stop());
          return;
        }
        video.srcObject = stream;
        await video.play();
        if (!Detector) {
          setNote("این مرورگر اسکن زنده ندارد. عکس QR را از دکمهٔ فایل بده.");
          return;
        }
        const detector = new Detector({ formats: ["qr_code"] });
        const tick = async () => {
          if (stop || !video) return;
          try {
            const codes = await detector.detect(video);
            const value = codes.find((code) => code.rawValue)?.rawValue;
            if (value) {
              onTextRef.current(value);
              return;
            }
          } catch {
            /* frame not ready */
          }
          timer = window.setTimeout(tick, 280);
        };
        timer = window.setTimeout(tick, 280);
      } catch {
        if (!stop) setNote("اجازهٔ دوربین داده نشد.");
      }
    })();

    return () => {
      stop = true;
      window.clearTimeout(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <div className="rounded-lg border border-border bg-bg p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold">اسکن QR</p>
        <button type="button" className="min-h-11 px-3 text-sm font-bold text-muted" onClick={onClose}>
          بستن
        </button>
      </div>
      <video ref={videoRef} className="mt-2 aspect-square w-full rounded-md bg-surface object-cover" muted playsInline />
      <p className="mt-2 text-xs text-muted">{note}</p>
    </div>
  );
}

async function decodeQrFile(file: File) {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.drawImage(bitmap, 0, 0);
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const jsQR = (await import("jsqr")).default;
  const code = jsQR(image.data, image.width, image.height);
  return code?.data || "";
}
