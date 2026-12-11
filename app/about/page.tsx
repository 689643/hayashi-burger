import { PageHero } from "@/components/layout/PageHero";
import { Reveal, ImageReveal } from "@/components/ui/Reveal";
import { Button, Eyebrow, Photo, Diamond } from "@/components/ui/primitives";
import { LogoHorizontal, LogoJapanese, Monogram, Wordmark } from "@/components/brand/Logo";
import { images } from "@/data/images";
import { philosophy } from "@/data/content";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { asset } from "@/lib/asset";

export const metadata = pageMeta({
  title: "ABOUT ブランド紹介",
  description: "「一つのバーガーに、妥協しない。」林ハンバーガー（HAYASHI BURGER）のブランドの考え方と、バーガーづくりへの姿勢をご紹介します。",
  path: "/about",
});

const promises = [
  { no: "01", en: "One Burger", title: "一つを、美味しく。", text: "大量に作ることよりも、目の前の一つを美味しく仕上げることを選びます。" },
  { no: "02", en: "Every Detail", title: "細部まで、手を抜かない。", text: "素材、焼き、重ね方、盛り付け。目立たない部分にこそ、味の差が生まれると考えています。" },
  { no: "03", en: "One Shop", title: "一つの店だからこそ。", text: "店舗は一つだけ。一人ひとりのお客様の顔が見える距離で、心を込めてお迎えします。" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        en="About"
        ja="ブランド紹介"
        lead="一つのバーガーに、妥協しない。HAYASHI BURGER が大切にしている考え方をご紹介します。"
        image={images.brandNight}
        crumbs={[{ name: "ABOUT", path: "/about" }]}
      />

      {/* CONCEPT */}
      <section aria-labelledby="concept" className="bg-ivory py-28 text-ink md:py-40">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow className="!text-umber">Brand Concept</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="concept" className="mincho mt-10 text-[1.9rem] leading-[1.6] md:text-[2.6rem]">
                {philosophy.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 space-y-6 text-[0.95rem] leading-[2.2] text-ink/80">
              {philosophy.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "mincho text-lg text-ink" : ""}>
                  {p}
                </p>
              ))}
            </Reveal>
          </div>
          <ImageReveal className="relative aspect-[4/5] overflow-hidden lg:col-span-5 lg:col-start-8">
            <Photo image={images.brandHands} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </ImageReveal>
        </div>
      </section>

      {/* COPY */}
      <section aria-label="ブランドコピー" className="relative overflow-hidden bg-ink py-32 md:py-48">
        <div className="container-x text-center">
          <Reveal>
            <p className="display text-[3.4rem] italic leading-[1] md:text-[8rem]">The Art of Burger.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex items-center justify-center gap-5 text-gold">
              <span className="h-px w-12 bg-current opacity-50" />
              <Diamond />
              <span className="h-px w-12 bg-current opacity-50" />
            </div>
            <p className="mincho mt-10 text-base text-ivory/85 md:text-lg">{site.subcopy}</p>
          </Reveal>
        </div>
      </section>

      {/* PROMISES */}
      <section aria-labelledby="promise" className="bg-ink pb-28 md:pb-40">
        <div className="container-x">
          <Reveal>
            <Eyebrow>Our Promise</Eyebrow>
            <h2 id="promise" className="mincho mt-8 text-2xl md:text-3xl">私たちが大切にすること</h2>
          </Reveal>
          <ol className="mt-16 grid gap-px bg-ivory/10 md:grid-cols-3">
            {promises.map((p, i) => (
              <Reveal as="li" key={p.no} delay={i * 0.1} className="bg-ink p-8 md:p-12">
                <span className="display text-6xl text-gold">{p.no}</span>
                <p className="label mt-8 text-ivory/60">{p.en}</p>
                <h3 className="mincho mt-3 text-xl">{p.title}</h3>
                <p className="mt-5 text-sm leading-[2] text-ivory/75">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* VALUES */}
      <section aria-labelledby="values" className="bg-umber py-28 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <ImageReveal className="relative aspect-[4/3] overflow-hidden lg:col-span-6">
            <Photo image={images.aboutTable} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </ImageReveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <Eyebrow>Values</Eyebrow>
              <h2 id="values" className="mincho mt-8 text-2xl md:text-3xl">ブランドが伝える価値</h2>
            </Reveal>
            <ul className="mt-12 border-t border-ivory/15">
              {philosophy.values.map((v, i) => (
                <Reveal as="li" key={v.en} delay={i * 0.05} className="flex items-baseline justify-between gap-6 border-b border-ivory/15 py-5">
                  <span className="label text-gold">{v.en}</span>
                  <span className="mincho text-sm text-ivory/85">{v.ja}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BRAND IDENTITY */}
      <section aria-labelledby="identity" className="bg-ivory py-28 text-ink md:py-36">
        <div className="container-x">
          <Reveal>
            <Eyebrow className="!text-umber">Brand Identity</Eyebrow>
            <h2 id="identity" className="mincho mt-8 text-2xl md:text-3xl">ロゴについて</h2>
            <p className="mt-6 max-w-2xl text-sm leading-[2.1] text-ink/75">
              シンボルマークは、H の縦画を B の背骨として共有させたモノグラム。二つの文字が一本の線でつながる姿に、素材と調理、店とお客様がひとつにつながる一皿への想いを込めています。ワードマークは装飾を削いだ細い線で描き、長く使える上質さと読みやすさを両立させました。
            </p>
          </Reveal>
          <div className="mt-16 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <Reveal className="flex aspect-square flex-col items-center justify-center gap-6 bg-ink text-ivory">
              <Monogram className="h-28 w-28 text-gold" title="シンボルマーク" />
              <span className="label text-ivory/60">Symbol</span>
            </Reveal>
            <Reveal delay={0.08} className="flex aspect-square flex-col items-center justify-center gap-8 bg-ink-2 px-8 text-ivory">
              <LogoHorizontal className="h-auto w-full max-w-[17rem]" title="横長ロゴ" />
              <span className="label text-ivory/60">Horizontal</span>
            </Reveal>
            <Reveal delay={0.16} className="flex aspect-square flex-col items-center justify-center gap-8 border border-ink/15 px-8">
              <Wordmark className="h-4 w-auto" title="英字ロゴ" />
              <LogoJapanese className="h-5 w-auto" title="日本語ロゴ" />
              <span className="label text-ink/60">Wordmark</span>
            </Reveal>
            <Reveal delay={0.24} className="flex aspect-square flex-col items-center justify-center gap-8 border border-ink/15">
              <div className="flex items-end gap-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/brand/favicon.svg")} alt="ファビコン（64px）" width={64} height={64} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/brand/favicon.svg")} alt="ファビコン（32px）" width={32} height={32} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/brand/favicon.svg")} alt="ファビコン（16px）" width={16} height={16} />
              </div>
              <span className="label text-ink/60">Favicon</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="次のページへ" className="bg-ink py-24 md:py-32">
        <div className="container-x flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <p className="mincho text-xl md:text-2xl">HAYASHI BURGER のバーガーを見る</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/menu" variant="solid">Our Menu</Button>
            <Button href="/quality">Quality</Button>
          </div>
        </div>
      </section>
    </>
  );
}
