import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/PageHero";
import { Reveal, ImageReveal } from "@/components/ui/Reveal";
import { Button, Draft, Photo } from "@/components/ui/primitives";
import { MenuCard, PriceTag } from "@/components/menu/MenuCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { getMenuItem, menu } from "@/data/menu";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return menu.map((m) => ({ slug: m.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getMenuItem(slug);
  if (!item) return {};
  return pageMeta({
    title: `${item.name} ${item.nameJa}`,
    description: `${item.nameJa}（${item.name}）— ${item.lead}`,
    path: `/menu/${item.slug}`,
  });
}

export default async function MenuDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getMenuItem(slug);
  if (!item) notFound();

  const idx = menu.findIndex((m) => m.slug === slug);
  const prev = menu[(idx - 1 + menu.length) % menu.length];
  const next = menu[(idx + 1) % menu.length];
  const others = menu.filter((m) => m.slug !== slug).slice(0, 3);

  // 価格が確定している場合のみ offers を出力（未確定情報は構造化データに含めない）
  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    alternateName: item.nameJa,
    description: item.description,
  };
  if (item.price != null) ld.offers = { "@type": "Offer", price: item.price, priceCurrency: "JPY" };

  return (
    <>
      <JsonLd data={ld} />
      <section className="bg-ink pt-28 md:pt-36">
        <div className="container-x">
          <Breadcrumbs
            items={[
              { name: "MENU", path: "/menu" },
              { name: item.name, path: `/menu/${item.slug}` },
            ]}
          />
        </div>
        <div className="container-x mt-10 grid gap-12 pb-24 lg:mt-14 lg:grid-cols-12 lg:gap-16 lg:pb-32">
          <div className="lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
          <ImageReveal className="relative aspect-[4/5] overflow-hidden lg:aspect-[5/6]">
            <Photo image={item.image} fill priority quality={85} sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            <span aria-hidden className="display absolute left-6 top-4 text-7xl text-ivory/90 md:text-8xl">{item.no}</span>
          </ImageReveal>
          </div>

          <div className="lg:col-span-5 lg:pt-6">
            <Reveal>
              <p className="label text-gold">Signature Burgers — {item.no}</p>
              <h1 className="mt-6">
                <span className="display block text-[2.6rem] leading-[1.02] md:text-6xl">{item.name}</span>
                <span className="mincho mt-4 block text-base text-ivory/75">{item.nameJa}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mincho mt-10 text-lg leading-[1.9]">{item.lead}</p>
              <p className="mt-6 text-[0.92rem] leading-[2.1] text-ivory/80">{item.description}</p>
            </Reveal>

            <Reveal delay={0.2} className="mt-12">
              <dl className="border-t border-ivory/15">
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ivory/15 py-5">
                  <dt className="flex flex-col">
                    <span className="label text-gold">Price</span>
                    <span className="text-[0.7rem] text-mute">価格</span>
                  </dt>
                  <dd>
                    <PriceTag price={item.price} />
                  </dd>
                </div>
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ivory/15 py-5">
                  <dt className="flex flex-col">
                    <span className="label text-gold">Ingredients</span>
                    <span className="text-[0.7rem] text-mute">構成・原材料</span>
                  </dt>
                  <dd className="text-sm leading-[1.9] text-ivory/85">
                    <ul className="flex flex-wrap gap-2">
                      {item.components.map((c) => (
                        <li key={c} className="border border-ivory/20 px-3 py-1 text-xs">{c}</li>
                      ))}
                    </ul>
                    {item.draft && (
                      <p className="mt-3 flex items-center gap-2 text-[0.72rem] text-mute">
                        <Draft /> 想定構成です。実際の原材料は確定次第掲載します。
                      </p>
                    )}
                  </dd>
                </div>
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ivory/15 py-5">
                  <dt className="flex flex-col">
                    <span className="label text-gold">Allergens</span>
                    <span className="text-[0.7rem] text-mute">アレルギー</span>
                  </dt>
                  <dd className="text-sm leading-[1.9] text-ivory/85">
                    {item.allergens ? (
                      item.allergens.join("・")
                    ) : (
                      <span className="flex flex-col gap-1">
                        <span className="inline-flex items-center gap-2">確定後に掲載します <Draft /></span>
                        <span className="text-[0.72rem] text-mute">食物アレルギーをお持ちの方は、ご注文時にスタッフへお申し出ください。</span>
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.3} className="mt-12 flex flex-col gap-3 sm:flex-row">
              <Button href="/shop" variant="solid">Visit Shop</Button>
              <Button href="/menu">All Menu</Button>
            </Reveal>

            <nav aria-label="前後の商品" className="mt-16 grid grid-cols-2 border-t border-ivory/15 pt-8">
              <Link href={`/menu/${prev.slug}`} className="group flex flex-col gap-2 pr-4">
                <span className="label flex items-center gap-2 text-mute">
                  <ArrowLeft aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" strokeWidth={1.25} /> Prev
                </span>
                <span className="display text-lg leading-tight group-hover:text-gold">{prev.name}</span>
              </Link>
              <Link href={`/menu/${next.slug}`} className="group flex flex-col items-end gap-2 border-l border-ivory/15 pl-4 text-right">
                <span className="label flex items-center gap-2 text-mute">
                  Next <ArrowRight aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.25} />
                </span>
                <span className="display text-lg leading-tight group-hover:text-gold">{next.name}</span>
              </Link>
            </nav>
          </div>
        </div>
      </section>

      <section aria-labelledby="other-menu" className="border-t border-ivory/10 bg-ink-2 py-24 md:py-32">
        <div className="container-x">
          <h2 id="other-menu" className="display text-4xl md:text-5xl">Other Burgers</h2>
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <MenuCard item={o} aspect="aspect-[4/3]" showDetails={false} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
