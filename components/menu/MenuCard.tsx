import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Draft, Photo } from "@/components/ui/primitives";
import { formatPrice, type MenuItem } from "@/data/menu";

export function PriceTag({ price, className = "" }: { price: number | null; className?: string }) {
  const p = formatPrice(price);
  return p ? (
    <span className={`display text-2xl ${className}`}>
      {p}
      <span className="ml-1 font-sans text-[0.65rem] tracking-normal text-mute">（税込）</span>
    </span>
  ) : (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="label text-ivory/80">Price TBA</span>
      <span className="text-[0.7rem] text-mute">価格未定</span>
      <Draft />
    </span>
  );
}

export function MenuCard({
  item,
  priority = false,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  showDetails = true,
}: {
  item: MenuItem;
  priority?: boolean;
  aspect?: string;
  sizes?: string;
  showDetails?: boolean;
}) {
  return (
    <article className="group relative">
      <Link href={`/menu/${item.slug}`} className="block focus-visible:outline-offset-8" aria-label={`${item.name}（${item.nameJa}）の詳細を見る`}>
        <div className={`relative overflow-hidden bg-ink-2 ${aspect}`}>
          <Photo
            image={item.image}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
          <span aria-hidden className="display absolute left-5 top-4 text-5xl text-ivory/90 md:text-6xl">
            {item.no}
          </span>
          <span
            aria-hidden
            className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/40 text-ivory transition-all duration-700 ease-[var(--ease-luxe)] group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
          </span>
        </div>
        <div className="pt-6">
          <h3 className="display text-[1.65rem] leading-tight tracking-[0.02em] text-ivory transition-colors duration-500 group-hover:text-gold md:text-3xl">
            {item.name}
          </h3>
          <p className="mincho mt-2 text-sm text-ivory/70">{item.nameJa}</p>
        </div>
      </Link>
      {showDetails && (
        <div className="mt-4 space-y-4">
          <p className="text-sm leading-[1.9] text-ivory/75">{item.lead}</p>
          <div className="hairline text-ivory" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <PriceTag price={item.price} />
            <Link href={`/menu/${item.slug}`} className="label link-line pb-0.5 text-gold" aria-label={`${item.name} の詳細`}>
              Detail
            </Link>
          </div>
          <dl className="space-y-1.5 text-[0.75rem] leading-relaxed text-mute">
            <div className="flex gap-3">
              <dt className="shrink-0">構成</dt>
              <dd className="flex flex-wrap items-center gap-x-1.5">
                {item.components.join(" / ")}
                {item.draft && <Draft />}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="shrink-0">アレルギー</dt>
              <dd>{item.allergens ? item.allergens.join("・") : "確定後に掲載します"}</dd>
            </div>
          </dl>
        </div>
      )}
    </article>
  );
}
