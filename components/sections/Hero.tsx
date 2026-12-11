"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Photo, Button } from "@/components/ui/primitives";
import { images } from "@/data/images";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  const line = (delay: number) => ({
    initial: reduce ? false : ({ y: "110%" } as const),
    animate: { y: "0%" },
    transition: { duration: 1.4, delay, ease },
  });
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 18 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay, ease },
  });

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      <motion.div style={{ y: imgY }} className="absolute inset-0">
        <div className="hero-zoom absolute inset-0">
          <Photo
            image={images.hero}
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover object-[62%_50%] md:object-[70%_50%]"
          />
        </div>
      </motion.div>
      {/* 文字の可読性を確保するグラデーション */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/30" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />
      <div aria-hidden className="grain absolute inset-0" />

      <motion.div style={{ y: textY, opacity: fade }} className="container-x relative flex h-full flex-col justify-end pb-24 md:pb-28 lg:pb-32">
        <motion.p {...fadeUp(0.2)} className="label mb-8 flex items-center gap-4 text-gold">
          <span>{site.name}</span>
          <span aria-hidden className="h-px w-10 bg-gold/60" />
          <span className="mincho !tracking-[0.3em] normal-case">{site.nameJa}</span>
        </motion.p>

        <h1 id="hero-title" className="display text-[clamp(3rem,11vw,6rem)] md:text-[clamp(6rem,9.4vw,10.5rem)] font-light uppercase text-ivory">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span {...line(0.35)} className="block">The Art</motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span {...line(0.5)} className="block whitespace-nowrap pl-[0.5em] md:pl-[1.2em]">
              of Burger<span className="text-gold">.</span>
            </motion.span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:mt-12 md:flex-row md:items-end md:justify-between">
          <motion.p {...fadeUp(1.0)} className="mincho text-base text-ivory/90 md:text-lg">
            {site.subcopy}
          </motion.p>
          <motion.div {...fadeUp(1.2)} className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href="/menu" variant="solid">Discover Our Menu</Button>
            <Button href="/about">Our Story</Button>
          </motion.div>
        </div>
      </motion.div>

      {/* 縦書きのコンセプトコピー（デスクトップ） */}
      <motion.p
        {...fadeUp(1.4)}
        className="mincho absolute right-10 top-1/2 hidden -translate-y-1/2 text-sm text-ivory/70 [writing-mode:vertical-rl] lg:block xl:right-14"
      >
        {site.concept}
      </motion.p>

      {/* スクロールインジケーター */}
      <div aria-hidden className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="label !text-[0.6rem] text-ivory/60">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.4s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>
    </section>
  );
}
