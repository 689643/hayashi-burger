import { PageHero } from "@/components/layout/PageHero";
import { Reveal, ImageReveal } from "@/components/ui/Reveal";
import { Button, Eyebrow, Photo, Draft } from "@/components/ui/primitives";
import { ShopMap, ShopTable } from "@/components/shop/ShopDetails";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "SHOP 店舗情報",
  description: "林ハンバーガー（HAYASHI BURGER）の店舗情報。住所・営業時間・アクセスなどは確定次第掲載します。",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <>
      <PageHero
        en="Visit Us"
        ja="店舗情報 — VISIT HAYASHI BURGER"
        lead="店舗はひとつだけ。訪れてくださる一人ひとりに、心を込めた一皿と時間をお届けします。"
        image={images.shopStools}
        crumbs={[{ name: "SHOP", path: "/shop" }]}
      />

      <section aria-labelledby="shop-info" className="bg-ink py-24 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Shop Information</Eyebrow>
              <h2 id="shop-info" className="mincho mt-8 text-2xl md:text-3xl">店舗のご案内</h2>
              <p className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-mute">
                <Draft className="mt-0.5 shrink-0" />
                店舗の詳細情報は現在準備中です。確定した項目から順次掲載します。
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <ShopTable />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.15}>
              <ShopMap className="aspect-[4/5]" />
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="atmosphere" className="bg-ivory py-24 text-ink md:py-36">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow className="!text-umber">Atmosphere</Eyebrow>
                <h2 id="atmosphere" className="mincho mt-8 text-2xl leading-[1.7] md:text-3xl">
                  特別な食事の時間を、
                  <br />
                  ゆっくりと。
                </h2>
                <p className="mt-8 text-sm leading-[2.1] text-ink/75">
                  一つのバーガーに向き合う時間を、心地よく過ごしていただけるように。落ち着いた空間で、できたての一品をお楽しみください。
                </p>
                <p className="mt-6 text-xs text-mute-dark">※ 写真はイメージです（実際の店舗写真に差し替え予定）。</p>
              </Reveal>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-8">
              <ImageReveal className="relative col-span-2 aspect-[16/9] overflow-hidden">
                <Photo image={images.shopMain} fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
              </ImageReveal>
              <ImageReveal delay={0.1} className="relative aspect-square overflow-hidden">
                <Photo image={images.shopCounter} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
              </ImageReveal>
              <ImageReveal delay={0.2} className="relative aspect-square overflow-hidden">
                <Photo image={images.shopLights} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="お問い合わせ" className="bg-ink py-24 md:py-32">
        <div className="container-x flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <p className="mincho text-xl md:text-2xl">ご来店に関するご質問は</p>
            <p className="mt-3 text-sm text-ivory/70">お問い合わせフォームよりご連絡ください。</p>
          </div>
          <Button href="/contact" variant="solid">Contact</Button>
        </div>
      </section>
    </>
  );
}
