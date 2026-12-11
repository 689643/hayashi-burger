import { PageHero } from "@/components/layout/PageHero";
import { Reveal, ImageReveal } from "@/components/ui/Reveal";
import { Button, Photo } from "@/components/ui/primitives";
import { images } from "@/data/images";
import { craft, quality } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "QUALITY 素材とこだわり",
  description: "パティ、バンズ、野菜、ソース、調理。林ハンバーガー（HAYASHI BURGER）の美味しさをつくる、細部へのこだわりをご紹介します。",
  path: "/quality",
});

export default function QualityPage() {
  return (
    <>
      <PageHero
        en="Quality"
        ja="素材とこだわり"
        lead="美味しさをつくる、細部へのこだわり。一つのバーガーを構成する素材と工程をご紹介します。"
        image={images.pageQuality}
        crumbs={[{ name: "QUALITY", path: "/quality" }]}
      />

      <section aria-label="素材とこだわり" className="bg-ink py-24 md:py-36">
        <div className="container-x space-y-28 md:space-y-44">
          {quality.map((q, i) => {
            const reverse = i % 2 === 1;
            return (
              <article key={q.key} id={q.key} aria-labelledby={`q-${q.key}`} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <ImageReveal
                  className={`relative aspect-[4/3] overflow-hidden lg:col-span-7 ${reverse ? "lg:order-2 lg:col-start-6" : ""}`}
                >
                  <Photo image={q.image} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
                </ImageReveal>
                <div className={`lg:col-span-4 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
                  <Reveal>
                    <p className="label flex items-center gap-4 text-gold">
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <span aria-hidden className="h-px w-10 bg-current opacity-60" />
                      <span className="mincho !tracking-[0.2em]">{q.ja}</span>
                    </p>
                    <h2 id={`q-${q.key}`} className="display mt-6 text-[3.4rem] md:text-7xl">
                      {q.label.charAt(0) + q.label.slice(1).toLowerCase()}
                    </h2>
                    <p className="mincho mt-6 text-lg leading-[1.8] md:text-xl">{q.title}</p>
                    <p className="mt-6 text-[0.92rem] leading-[2.1] text-ivory/75">{q.text}</p>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="process" className="bg-umber py-24 md:py-36">
        <div className="container-x">
          <Reveal>
            <p className="label text-gold">Our Craft</p>
            <h2 id="process" className="mincho mt-6 text-2xl md:text-3xl">一つのバーガーができるまで</h2>
          </Reveal>
          <ol className="mt-16 border-t border-ivory/15">
            {craft.map((s, i) => (
              <Reveal as="li" key={s.no} delay={i * 0.05} className="grid gap-4 border-b border-ivory/15 py-8 md:grid-cols-[6rem_12rem_1fr] md:items-baseline md:gap-10">
                <span className="display text-4xl text-gold">{s.no}</span>
                <span>
                  <span className="label block text-ivory/60">{s.label}</span>
                  <span className="mincho mt-1 block text-xl">{s.title}</span>
                </span>
                <p className="text-sm leading-[2] text-ivory/75">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-10 text-xs leading-relaxed text-ivory/55">
            ※ 本ページはブランドの考え方を表したものです。具体的な産地や製法については、確定次第掲載します。
          </p>
        </div>
      </section>

      <section aria-label="メニューへ" className="bg-ink py-24 md:py-32">
        <div className="container-x flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <p className="mincho text-xl md:text-2xl">こだわりを、一つのバーガーで。</p>
          <Button href="/menu" variant="solid">Discover Our Menu</Button>
        </div>
      </section>
    </>
  );
}
