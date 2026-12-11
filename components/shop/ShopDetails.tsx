import { MapPin } from "lucide-react";
import { Draft } from "@/components/ui/primitives";
import { shop, PENDING_TEXT } from "@/data/site";

function Pending() {
  return (
    <span className="inline-flex items-center gap-2 text-ivory/60">
      {PENDING_TEXT}
      <Draft />
    </span>
  );
}

/** 店舗情報テーブル — data/site.ts の値をそのまま表示（未確定は「確定次第掲載」） */
export function ShopTable({ compact = false }: { compact?: boolean }) {
  const rows: { label: string; ja: string; value: React.ReactNode }[] = [
    { label: "NAME", ja: "店舗名", value: <span className="mincho">{shop.name}<span className="ml-3 label text-mute">{shop.nameEn}</span></span> },
    {
      label: "ADDRESS",
      ja: "住所",
      value: shop.address ? (
        <span>
          {shop.postalCode && <span className="mr-2">〒{shop.postalCode}</span>}
          {shop.address}
        </span>
      ) : (
        <Pending />
      ),
    },
    {
      label: "TEL",
      ja: "電話番号",
      value: shop.tel ? <a className="link-line" href={`tel:${shop.tel.replace(/[^\d+]/g, "")}`}>{shop.tel}</a> : <Pending />,
    },
    {
      label: "HOURS",
      ja: "営業時間",
      value: shop.hours ? (
        <span className="block space-y-1">
          {shop.hours.map((h) => (
            <span key={h.label} className="block">
              <span className="mr-4 text-ivory/60">{h.label}</span>
              {h.time}
            </span>
          ))}
        </span>
      ) : (
        <Pending />
      ),
    },
    { label: "CLOSED", ja: "定休日", value: shop.closed ?? <Pending /> },
    {
      label: "ACCESS",
      ja: "アクセス",
      value: shop.access ? (
        <span className="block space-y-1">
          {shop.access.map((a) => (
            <span key={a} className="block">{a}</span>
          ))}
        </span>
      ) : (
        <Pending />
      ),
    },
  ];
  if (!compact) {
    rows.push({ label: "SEATS", ja: "席数", value: shop.seats ?? <Pending /> });
    rows.push({ label: "PAYMENT", ja: "お支払い", value: shop.payment ?? <Pending /> });
  }
  return (
    <dl className="border-t border-ivory/15">
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-ivory/15 py-5 md:grid-cols-[10rem_1fr]">
          <dt className="flex flex-col">
            <span className="label text-gold">{r.label}</span>
            <span className="text-[0.7rem] text-mute">{r.ja}</span>
          </dt>
          <dd className="text-sm leading-relaxed text-ivory/90 md:text-[0.95rem]">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Google マップ — mapQuery が設定されるまでは地図を出さず、案内を表示 */
export function ShopMap({ className = "" }: { className?: string }) {
  if (shop.mapQuery) {
    const src = `https://www.google.com/maps?q=${encodeURIComponent(shop.mapQuery)}&output=embed`;
    return (
      <div className={`relative overflow-hidden bg-ink-2 ${className}`}>
        <iframe
          title={`${shop.name} の地図`}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full grayscale-[0.7] contrast-[1.05]"
        />
      </div>
    );
  }
  return (
    <div className={`relative flex flex-col items-center justify-center gap-4 overflow-hidden border border-ivory/15 bg-ink-2 text-center ${className}`}>
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.07]" preserveAspectRatio="none" viewBox="0 0 400 300">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`h${i}`} x1="0" x2="400" y1={i * 22} y2={i * 22 + 18} stroke="#F4EFE5" strokeWidth="0.6" />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={`v${i}`} y1="0" y2="300" x1={i * 26} x2={i * 26 - 30} stroke="#F4EFE5" strokeWidth="0.6" />
        ))}
      </svg>
      <MapPin aria-hidden className="relative h-6 w-6 text-gold" strokeWidth={1} />
      <p className="label relative text-ivory/80">Google Map</p>
      <p className="relative max-w-xs px-6 text-xs leading-relaxed text-mute">
        店舗所在地の確定後に、こちらへ地図を表示します。
      </p>
    </div>
  );
}
