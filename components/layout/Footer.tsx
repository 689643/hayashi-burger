import Link from "next/link";
import { LogoJapanese, Monogram, Wordmark } from "@/components/brand/Logo";
import { nav, shop, site, social, PENDING_TEXT } from "@/data/site";
import { Draft } from "@/components/ui/primitives";

export function Footer() {
  const socials = social.filter((s) => s.href);
  return (
    <footer className="relative border-t border-ivory/10 bg-ink text-ivory">
      <div className="container-x grid gap-16 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <Link href="/" aria-label={`${site.name} ホーム`} className="inline-flex items-center gap-6 text-ivory transition-colors hover:text-gold">
            <Monogram className="h-16 w-16" title="" />
            <span className="flex flex-col gap-3">
              <Wordmark className="h-3.5 w-auto" title="" />
              <LogoJapanese className="h-3 w-auto opacity-75" title="" />
            </span>
          </Link>
          <p className="display mt-10 text-4xl italic text-ivory/90 lg:text-5xl">The Art of Burger.</p>
          <p className="mincho mt-4 text-sm text-mute">{site.subcopy}</p>
        </div>

        <nav aria-label="フッターナビゲーション" className="lg:col-span-3">
          <p className="label mb-6 text-gold">SITEMAP</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="label link-line pb-0.5 text-ivory/80 hover:text-ivory">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="label link-line pb-0.5 text-ivory/80 hover:text-ivory">
                PRIVACY POLICY
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="label mb-6 text-gold">VISIT</p>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="sr-only">店舗名</dt>
              <dd className="mincho text-base">{shop.name}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="label w-16 shrink-0 pt-1 text-mute">ADDRESS</dt>
              <dd className="text-ivory/80">{shop.address ?? <span className="inline-flex items-center gap-2">{PENDING_TEXT}<Draft /></span>}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="label w-16 shrink-0 pt-1 text-mute">TEL</dt>
              <dd className="text-ivory/80">
                {shop.tel ? <a href={`tel:${shop.tel.replace(/[^\d+]/g, "")}`}>{shop.tel}</a> : <span className="inline-flex items-center gap-2">{PENDING_TEXT}<Draft /></span>}
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="label w-16 shrink-0 pt-1 text-mute">HOURS</dt>
              <dd className="text-ivory/80">
                {shop.hours ? shop.hours.map((h) => <span key={h.label} className="block">{h.label} {h.time}</span>) : <span className="inline-flex items-center gap-2">{PENDING_TEXT}<Draft /></span>}
              </dd>
            </div>
          </dl>
          <div className="mt-10">
            <p className="label mb-4 text-gold">FOLLOW</p>
            {socials.length > 0 ? (
              <ul className="flex gap-6">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href!} target="_blank" rel="noopener noreferrer" className="label link-line pb-0.5">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-mute">公式SNSは開設次第ご案内します。</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col gap-4 py-8 text-[0.7rem] text-mute md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">
            掲載写真はイメージ（仮素材）です。商品・価格・店舗情報は確定次第掲載します。
          </p>
          <p className="label !tracking-[0.24em]">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
