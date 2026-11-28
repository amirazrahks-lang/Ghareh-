import { clsx, type ClassValue } from "clsx";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function PageHead({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="mb-6">
      <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
      {lede ? <p className="mt-1 max-w-2xl text-sm text-muted">{lede}</p> : null}
    </header>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("rounded-lg border border-border bg-surface p-4", className)}>{children}</section>;
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" | "quiet" };

export function Btn({ variant = "primary", className, type = "button", ...props }: BtnProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-bold transition-opacity disabled:opacity-50",
        variant === "primary" && "bg-primary text-primary-fg",
        variant === "ghost" && "border border-border bg-surface-2 text-fg",
        variant === "danger" && "bg-danger text-fg",
        variant === "quiet" && "bg-transparent text-muted",
        className,
      )}
      {...props}
    />
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-muted">{label}</span>
      {children}
    </label>
  );
}

const control =
  "min-h-11 w-full rounded-md border border-border bg-bg px-3 text-sm text-fg outline-none focus:border-primary";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(control, props.className)} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(control, "min-h-32 py-2", props.className)} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cn(control, props.className)} />;
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={cn(
        "min-h-11 rounded-md px-3 text-sm font-bold",
        on ? "bg-accent text-fg" : "bg-surface-2 text-muted",
      )}
    >
      {label}: {on ? "روشن" : "خاموش"}
    </button>
  );
}

export function Skeleton() {
  return (
    <div className="grid gap-3" aria-hidden="true">
      <div className="h-24 rounded-lg bg-surface" />
      <div className="h-40 rounded-lg bg-surface" />
    </div>
  );
}
