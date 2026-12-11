import Link from "next/link";
import { Reveal, ImageReveal } from "@/components/ui/Reveal";
import { ArrowLink, Button, Diamond, Eyebrow, Photo } from "@/components/ui/primitives";
import { MenuCard } from "@/components/menu/MenuCard";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { NewsList } from "@/components/news/NewsList";
import { ShopMap, ShopTable } from "@/components/shop/ShopDetails";
import { Monogram } from "@/components/brand/Logo";
import { images } from "@/data/images";
import { menu } from "@/data/menu";
import { craft, gallery, philosophy, quality } from "@/data/content";
import { sortedNews } from "@/data/news";

/* ═════════ 02 BRAND PHILOSOPHY ═════════ */
export function PhilosophySection() {
  return (
    <section aria-labelledby="philosophy-title" className="relative overflow-hidden bg-ivory text-ink">
      <div className="container-x grid gap-16 py-28 md:py-36 lg:grid-cols-12 lg:gap-10 lg:py-44">
        <div className="lg:col-span-5 lg:pt-10">
          <Reveal>
            <Eyebrow no="02" className="!text-umber">Brand Philosophy</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="philosophy-title" className="mincho mt-10 text-[1.9rem] leading-[1.6] md:text-[2.6rem]">
              一つのバーガーに、
              <br />
              妥協しない。
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 space-y-6 text-[0.95rem] leading-[2.2] text-ink/80">
            {philosophy.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "mincho text-lg text-ink" : ""}>
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.3} className="mt-12">
            <Button href="/about" tone="dark">Our Story</Button>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <div className="grid grid-cols-12 gap-4">
            <ImageReveal className="relative col-span-10 col-start-3 aspect-[4/5] overflow-hidden md:col-span-8 md:col-start-5">
              <Photo image={images.philosophyMain} fill sizes="(min-width: 1024px) 40vw, 80vw" className="object-cover" />
            </ImageReveal>
            <ImageReveal delay={0.2} className="relative col-span-6 -mt-32 aspect-[3/4] overflow-hidden border-[10px] border-ivory md:col-span-5 md:-mt-56">
              <Photo image={images.philosophySub} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
            </ImageReveal>
          </div>
          <p
            aria-hidden
            className="display pointer-events-none absolute -right-4 top-1/2 hidden select-none text-[9rem] italic leading-none text-umber/[0.07] [writing-mode:vertical-rl] xl:block"
          >
            Uncompromising
          </p>
        </div>
      </div>

      <div className="border-t border-ink/10">
        <ul className="container-x grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {philosophy.values.map((v, i) => (
            <Reveal as="li" key={v.en} delay={i * 0.06} className="flex flex-col gap-2 border-ink/10 py-8 pr-4 odd:border-r md:border-r md:px-6 md:first:pl-0 lg:last:border-r-0">
              <span className="label !text-[0.62rem] text-umber">{v.en}</span>
              <span className="mincho text-[0.8rem] text-ink/75">{v.ja}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ═════════ 03 SIGNATURE BURGERS ═════════ */
export function SignatureSection() {
  const [first, ...rest] = menu;
  return (
    <section aria-labelledby="signature-title" className="relative bg-ink py-28 md:py-36 lg:py-44">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Eyebrow no="03">Signature Burgers</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="signature-title" className="display mt-8 text-[3.2rem] md:text-[5.5rem] lg:text-[6.5rem]">
                Signature
                <br />
                <span className="italic text-ivory/80">Burgers</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="max-w-sm">
            <p className="mincho text-sm leading-[2.1] text-ivory/75">
              素材の組み合わせと、焼き、重ね方。それぞれに異なる表情を持つ、HAYASHI BURGER のバーガーをご紹介します。
            </p>
            <ArrowLink href="/menu" className="mt-6 text-gold">View All Menu</ArrowLink>
          </Reveal>
        </div>

        {/* 01：大きく見せる主役カード */}
        <Reveal className="mt-20 md:mt-28">
          <article className="group grid items-end gap-10 lg:grid-cols-12">
            <Link href={`/menu/${first.slug}`} className="relative block aspect-[4/3] overflow-hidden lg:col-span-8 lg:aspect-[16/10]" aria-label={`${first.name} の詳細を見る`}>
              <Photo
                image={first.image}
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover transition-transform duration-[1800ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
              />
            </Link>
            <div className="lg:col-span-4 lg:pb-4">
              <p className="display text-7xl text-gold/90 md:text-8xl">{first.no}</p>
              <h3 className="display mt-4 text-[2.2rem] leading-[1.05] md:text-5xl">{first.name}</h3>
              <p className="mincho mt-3 text-sm text-ivory/70">{first.nameJa}</p>
              <p className="mt-8 text-sm leading-[2] text-ivory/80">{first.description}</p>
              <div className="mt-10">
                <Button href={`/menu/${first.slug}`}>View Detail</Button>
              </div>
            </div>
          </article>
        </Reveal>

        {/* 02–06：段差をつけたエディトリアル配置 */}
        <ul className="mt-24 grid gap-x-8 gap-y-20 sm:grid-cols-2 md:mt-32 lg:grid-cols-3 lg:gap-x-10">
          {rest.map((item, i) => (
            <Reveal as="li" key={item.slug} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:mt-24" : i % 3 === 2 ? "lg:mt-12" : ""}>
              <MenuCard item={item} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ═════════ 04 THE QUALITY ═════════ */
export function QualitySection() {
  return (
    <section aria-labelledby="quality-title" className="relative overflow-hidden bg-umber py-28 md:py-36 lg:py-44">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow no="04">The Quality</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="quality-title" className="mincho mt-10 text-[1.75rem] leading-[1.7] md:text-[2.4rem]">
                美味しさをつくる、
                <br />
                細部へのこだわり。
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-sm leading-[2.1] text-ivory/75">
                一つのバーガーは、いくつもの素材と工程の積み重ね。どれか一つが欠けても、あの一口にはなりません。
              </p>
              <ArrowLink href="/quality" className="mt-8 text-gold">Explore Quality</ArrowLink>
            </Reveal>
          </div>
          <ImageReveal className="relative aspect-[16/11] overflow-hidden lg:col-span-7">
            <Photo image={images.qualityIntro} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </ImageReveal>
        </div>

        <ol className="mt-24 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:mt-32 lg:grid-cols-5">
          {quality.map((q, i) => (
            <Reveal as="li" key={q.key} delay={i * 0.08} className="group bg-umber">
              <Link href={`/quality#${q.key}`} className="block h-full">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Photo image={q.image} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-umber via-umber/10 to-transparent" />
                  <span className="display absolute bottom-4 left-5 text-4xl text-ivory">{q.label.charAt(0) + q.label.slice(1).toLowerCase()}</span>
                </div>
                <div className="p-5 pb-8">
                  <p className="label flex items-center gap-3 text-gold">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="mincho !tracking-[0.2em]">{q.ja}</span>
                  </p>
                  <p className="mt-3 text-[0.8rem] leading-[1.95] text-ivory/75">{q.title}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═════════ 05 OUR CRAFT ═════════ */
export function CraftSection() {
  return (
    <section aria-labelledby="craft-title" className="relative bg-ink py-28 md:py-36 lg:py-44">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow no="05">Our Craft</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="craft-title" className="display mt-8 text-[3.2rem] md:text-[5.5rem]">
                From Fire
                <br />
                <span className="pl-[1em] italic text-ivory/80">to Plate.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <p className="mincho text-[0.95rem] leading-[2.2] text-ivory/80">
              注文を受けてから、お客様の前に届くまで。一つのバーガーが完成するまでの時間を、私たちはもっとも大切にしています。
            </p>
          </Reveal>
        </div>

        <ol className="mt-20 grid gap-y-16 md:mt-28 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4 lg:gap-x-6">
          {craft.map((s, i) => (
            <Reveal as="li" key={s.no} delay={i * 0.1} className={i % 2 === 1 ? "lg:mt-20" : ""}>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Photo image={s.image} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="mt-6 flex items-baseline gap-4">
                <span className="display text-4xl text-gold">{s.no}</span>
                <span className="label text-ivory/70">{s.label}</span>
              </div>
              <h3 className="mincho mt-3 text-xl">{s.title}</h3>
              <p className="mt-3 text-[0.82rem] leading-[2] text-ivory/70">{s.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-24 md:mt-32">
          <div className="relative aspect-[16/9] overflow-hidden md:aspect-[21/9]">
            <Photo image={images.craftKitchen} fill sizes="100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
            <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center p-8 md:p-16">
              <p className="label text-gold">The Kitchen</p>
              <p className="mincho mt-5 text-lg leading-[2] md:text-2xl">
                目の前の一つに、
                <br />
                集中する。
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═════════ 06 GALLERY ═════════ */
export function GallerySection() {
  return (
    <section aria-labelledby="gallery-title" className="bg-ink pb-28 md:pb-36 lg:pb-44">
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-8 border-t border-ivory/10 pt-28 md:flex-row md:items-end md:justify-between md:pt-36">
          <div>
            <Reveal>
              <Eyebrow no="06">Gallery</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="gallery-title" className="display mt-8 text-[3.2rem] md:text-[5.5rem]">Gallery</h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <ArrowLink href="/gallery" className="text-gold">View Gallery</ArrowLink>
          </Reveal>
        </div>
        <Reveal>
          <GalleryGrid items={gallery.slice(0, 8)} />
        </Reveal>
      </div>
    </section>
  );
}

/* ═════════ 07 NEWS ═════════ */
export function NewsSection() {
  return (
    <section aria-labelledby="news-title" className="bg-ivory py-28 text-ink md:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <Eyebrow no="07" className="!text-umber">News</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="news-title" className="display mt-8 text-[3.2rem] md:text-[5rem]">News</h2>
            <p className="mincho mt-4 text-sm text-ink/70">お知らせ</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 hidden lg:block">
            <Button href="/news" tone="dark">All News</Button>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-8">
          <NewsList posts={sortedNews().slice(0, 4)} tone="light" />
          <div className="mt-10 lg:hidden">
            <Button href="/news" tone="dark">All News</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═════════ 08 SHOP INFORMATION ═════════ */
export function ShopSection() {
  return (
    <section aria-labelledby="shop-title" className="relative bg-ink py-28 md:py-36 lg:py-44">
      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow no="08">Shop Information</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="shop-title" className="display mt-8 text-[2.9rem] leading-[1] md:text-[4.6rem]">
                Visit
                <br />
                Hayashi Burger
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mincho mt-8 max-w-md text-[0.95rem] leading-[2.2] text-ivory/80">
                店舗はひとつだけ。だからこそ、訪れてくださる一人ひとりに、心を込めた一皿と時間をお届けします。
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-12">
              <ShopTable compact />
              <div className="mt-10">
                <Button href="/shop">Shop Detail</Button>
              </div>
            </Reveal>
          </div>
          <div className="grid grid-cols-6 gap-3 lg:col-span-7">
            <ImageReveal className="relative col-span-6 aspect-[16/11] overflow-hidden">
              <Photo image={images.shopMain} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </ImageReveal>
            <ImageReveal delay={0.15} className="relative col-span-3 aspect-square overflow-hidden">
              <Photo image={images.shopCounter} fill sizes="(min-width: 1024px) 29vw, 50vw" className="object-cover" />
            </ImageReveal>
            <Reveal delay={0.25} className="col-span-3">
              <ShopMap className="aspect-square" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═════════ 09 CONTACT (CTA) ═════════ */
export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-title" className="relative overflow-hidden border-t border-ivory/10 bg-ink-2">
      <div className="container-x flex flex-col items-center py-28 text-center md:py-36">
        <Reveal>
          <Monogram className="mx-auto h-14 w-14 text-gold" title="" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="label mt-10 text-gold">09 — Contact</p>
          <h2 id="contact-cta-title" className="display mt-6 text-[2.8rem] md:text-[4.5rem]">
            Get in Touch
          </h2>
          <p className="mincho mt-6 text-sm leading-[2.1] text-ivory/75">
            ご質問やご相談は、お問い合わせフォームよりお気軽にご連絡ください。
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-12 flex items-center gap-6">
          <Diamond className="text-gold/60" />
          <Button href="/contact" variant="solid">Contact Us</Button>
          <Diamond className="text-gold/60" />
        </Reveal>
      </div>
    </section>
  );
}
