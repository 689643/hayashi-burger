import Link from "next/link";
import { Photo } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import type { SiteImage } from "@/data/images";

type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "HOME", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label="パンくずリスト">
        <ol className="label flex flex-wrap items-center gap-3 !text-[0.62rem] text-ivory/60">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden className="h-px w-4 bg-current" />}
              {i < all.length - 1 ? (
                <Link href={c.path} className="hover:text-gold">
                  {c.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-ivory/90">{c.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** 下層ページ共通のページヘッダー */
export function PageHero({
  en,
  ja,
  lead,
  image,
  crumbs,
}: {
  en: string;
  ja: string;
  lead?: string;
  image?: SiteImage;
  crumbs: Crumb[];
}) {
  return (
    <section className={`relative overflow-hidden bg-ink ${image ? "min-h-[72svh] md:min-h-[78vh]" : ""}`}>
      {image && (
        <>
          <div className="hero-zoom absolute inset-0">
            <Photo image={image} fill priority sizes="100vw" quality={85} className="object-cover" />
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/40" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />
        </>
      )}
      <div className={`container-x relative flex flex-col justify-end ${image ? "min-h-[72svh] pb-16 pt-36 md:min-h-[78vh] md:pb-24" : "pb-16 pt-40 md:pb-20 md:pt-52"}`}>
        <Reveal>
          <Breadcrumbs items={crumbs} />
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-10 flex flex-col gap-4">
            <span className="display text-[3.4rem] md:text-[6.5rem] lg:text-[8rem]">{en}</span>
            <span className="mincho text-sm text-gold md:text-base">{ja}</span>
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={0.2}>
            <p className="mincho mt-8 max-w-xl text-[0.95rem] leading-[2.1] text-ivory/80">{lead}</p>
          </Reveal>
        )}
      </div>
      {!image && <div className="container-x"><div className="hairline text-ivory" /></div>}
    </section>
  );
}
