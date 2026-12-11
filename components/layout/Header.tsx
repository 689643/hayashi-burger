"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LogoHorizontal, Monogram, LogoJapanese } from "@/components/brand/Logo";
import { nav, site } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ページ遷移時にメニューを閉じる
  useEffect(() => setOpen(false), [pathname]);

  // スクロールロック・Esc で閉じる・フォーカス管理
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll<HTMLElement>("a,button")];
        const all = [toggleRef.current!, ...items];
        const idx = all.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault();
          all[all.length - 1].focus();
        } else if (!e.shiftKey && idx === all.length - 1) {
          e.preventDefault();
          all[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const solid = scrolled || open;

  return (
    <>
      <a
        href="#main"
        className="label fixed left-4 top-3 z-[70] -translate-y-24 bg-ivory px-4 py-2 text-ink transition-transform focus:translate-y-0"
      >
        本文へスキップ
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,height] duration-700 ease-[var(--ease-luxe)] ${
          solid ? "border-b border-ivory/10 bg-ink/92 backdrop-blur-md" : "border-b border-transparent bg-gradient-to-b from-ink/60 to-transparent"
        }`}
      >
        <div className={`container-x flex items-center justify-between transition-[height] duration-700 ${scrolled ? "h-16 lg:h-[4.5rem]" : "h-20 lg:h-24"}`}>
          <Link href="/" aria-label={`${site.name} ホーム`} className="relative z-[60] text-ivory transition-colors hover:text-gold">
            <LogoHorizontal className="hidden h-9 w-auto sm:block lg:h-10" title="" />
            <Monogram className="h-10 w-10 sm:hidden" title="" />
          </Link>

          <nav aria-label="メインナビゲーション" className="hidden xl:block">
            <ul className="flex items-center gap-8 2xl:gap-10">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`label relative !text-[0.68rem] py-2 transition-colors duration-300 hover:text-gold ${
                      isActive(item.href) ? "text-gold" : "text-ivory/85"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ${isActive(item.href) ? "w-full" : "w-0"}`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="relative z-[60] -mr-2 flex h-12 w-12 items-center justify-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-7">
              <span
                className={`absolute left-0 block h-px w-full bg-ivory transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 block h-px bg-ivory transition-all duration-500 ${open ? "top-1.5 w-full -rotate-45" : "top-3 w-4/6"}`}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="サイトメニュー"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink pt-24 xl:hidden"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="モバイルナビゲーション" className="container-x flex-1">
              <ul className="border-t border-ivory/10">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-ivory/10"
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.08 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span className={`display text-[2.1rem] sm:text-5xl ${isActive(item.href) ? "text-gold" : "text-ivory"}`}>
                        {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                      </span>
                      <span className="mincho text-xs text-mute">{item.ja}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-x flex items-center justify-between py-8 text-ivory/70">
              <LogoJapanese className="h-3.5 w-auto" />
              <span className="label text-mute">{site.tagline}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
