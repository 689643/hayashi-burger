import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* ───────── Button ───────── */
type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "ghost";
  tone?: "light" | "dark";
  className?: string;
};

export function Button({ href, children, variant = "outline", tone = "light", className = "" }: ButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-4 overflow-hidden label !text-[0.72rem] px-8 h-14 min-w-[13rem] transition-colors duration-500 ease-[var(--ease-luxe)]";
  const styles = {
    solid:
      tone === "light"
        ? "bg-ivory text-ink hover:bg-gold"
        : "bg-ink text-ivory hover:bg-umber",
    outline:
      tone === "light"
        ? "border border-ivory/40 text-ivory hover:border-gold hover:text-ink"
        : "border border-ink/30 text-ink hover:border-ink hover:text-ivory",
    ghost: tone === "light" ? "text-ivory" : "text-ink",
  }[variant];
  const fill = variant === "outline" ? (tone === "light" ? "bg-gold" : "bg-ink") : "";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {variant === "outline" && (
        <span
          aria-hidden
          className={`absolute inset-0 origin-left scale-x-0 ${fill} transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-x-100 group-focus-visible:scale-x-100`}
        />
      )}
      <span className="relative">{children}</span>
      <ArrowRight aria-hidden className="relative h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} />
    </Link>
  );
}

/* ───────── Text link with arrow ───────── */
export function ArrowLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 label ${className}`}>
      <span className="link-line pb-1">{children}</span>
      <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} />
    </Link>
  );
}

/* ───────── Section label (例: 02 — BRAND PHILOSOPHY) ───────── */
export function Eyebrow({ no, children, className = "" }: { no?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-4 text-gold ${className}`}>
      {no && <span>{no}</span>}
      {no && <span aria-hidden className="inline-block h-px w-10 bg-current opacity-60" />}
      <span>{children}</span>
    </p>
  );
}

/* ───────── Draft badge（仮データ表示） ───────── */
export function Draft({ children = "仮", className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center border border-gold/60 px-1.5 py-px font-sans text-[0.625rem] leading-4 tracking-[0.1em] text-gold ${className}`}
      title="未確定の情報です（差し替え予定）"
    >
      {children}
    </span>
  );
}

export { Photo } from "./Photo";

/* ───────── Ornament ───────── */
export function Diamond({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 10" aria-hidden className={`h-2 w-2 ${className}`}>
      <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" />
    </svg>
  );
}
