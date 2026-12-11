"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Plus } from "lucide-react";
import type { GalleryItem } from "@/data/content";
import { loaderFor } from "@/components/ui/Photo";
import { asset } from "@/lib/asset";

const spanClass: Record<GalleryItem["span"], string> = {
  large: "col-span-2 row-span-2",
  wide: "col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
  square: "col-span-1 row-span-1",
};

/** 大きさの異なる写真を組み合わせたグリッド＋ライトボックス */
export function GalleryGrid({ items, filterable = false }: { items: GalleryItem[]; filterable?: boolean }) {
  const [filter, setFilter] = useState<"ALL" | GalleryItem["category"]>("ALL");
  const [index, setIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visible = filter === "ALL" ? items : items.filter((i) => i.category === filter);
  const categories = ["ALL", ...Array.from(new Set(items.map((i) => i.category)))] as const;

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i == null ? i : (i + d + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (index == null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        // ダイアログ内でフォーカスを循環
        const dlg = document.getElementById("lightbox");
        const f = dlg ? [...dlg.querySelectorAll<HTMLElement>("button")] : [];
        if (!f.length) return;
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  // スワイプ操作（スマートフォン）
  const touchX = useRef<number | null>(null);

  const current = index != null ? visible[index] : null;

  return (
    <>
      {filterable && (
        <div role="group" aria-label="カテゴリーで絞り込み" className="mb-10 flex flex-wrap gap-x-8 gap-y-3">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`label py-2 transition-colors ${filter === c ? "text-gold" : "text-ivory/60 hover:text-ivory"}`}
            >
              <span className={filter === c ? "border-b border-gold pb-1" : ""}>{c}</span>
            </button>
          ))}
        </div>
      )}

      <ul className="grid auto-rows-[44vw] grid-flow-dense grid-cols-2 gap-2 sm:auto-rows-[30vw] md:grid-cols-3 md:gap-3 md:auto-rows-[22vw] xl:auto-rows-[17rem] xl:grid-cols-4">
        {visible.map((item, i) => (
          <li key={item.image.src} className={`${spanClass[item.span]} relative`}>
            <button
              type="button"
              className="group relative block h-full w-full overflow-hidden bg-ink-2"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setIndex(i);
              }}
              aria-label={`拡大表示：${item.image.alt}`}
            >
              <Image
                src={asset(item.image.src)}
                loader={loaderFor(item.image.src)}
                alt={item.image.alt}
                fill
                sizes={item.span === "large" || item.span === "wide" ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-105"
              />
              <span aria-hidden className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/35" />
              <span
                aria-hidden
                className="absolute bottom-3 left-3 flex items-center gap-2 opacity-0 transition-all duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Plus className="h-4 w-4 text-ivory" strokeWidth={1.25} />
                <span className="label !text-[0.6rem] text-ivory">{item.category}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && (
          <motion.div
            id="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="写真の拡大表示"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/96 backdrop-blur-sm"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={close}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current == null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <motion.figure
              key={current.image.src}
              className="relative h-[72vh] w-[92vw] md:h-[82vh] md:w-[80vw]"
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image loader={loaderFor(current.image.src)} src={asset(current.image.src)} alt={current.image.alt} fill sizes="90vw" quality={85} className="object-contain" />
              <figcaption className="absolute -bottom-10 left-0 right-0 flex justify-between text-xs text-ivory/70">
                <span>{current.image.alt}</span>
                <span className="label !tracking-[0.2em]">
                  {String(index! + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}
                </span>
              </figcaption>
            </motion.figure>

            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="閉じる"
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center text-ivory transition-colors hover:text-gold md:right-8 md:top-8"
            >
              <X className="h-6 w-6" strokeWidth={1} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="前の写真"
              className="absolute left-2 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center text-ivory transition-colors hover:text-gold md:left-6"
            >
              <ChevronLeft className="h-7 w-7" strokeWidth={1} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="次の写真"
              className="absolute right-2 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center text-ivory transition-colors hover:text-gold md:right-6"
            >
              <ChevronRight className="h-7 w-7" strokeWidth={1} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
