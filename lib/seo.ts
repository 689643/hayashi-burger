import type { Metadata } from "next";
import { shop, site, social } from "@/data/site";

/** ページ共通のメタデータ生成 */
export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title?: string;
  description?: string;
  path: string;
  image?: string;
}): Metadata {
  const desc = description ?? site.description;
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: title ? `${title} | ${site.name}` : `${site.name} | ${site.nameJa}`,
      description: desc,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * 構造化データ（Restaurant）
 * 未確定の住所・電話番号・営業時間は出力しない。
 */
export function restaurantJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: shop.nameEn,
    alternateName: shop.name,
    url: site.url,
    logo: `${site.url}/brand/hb-monogram-ink.svg`,
    image: `${site.url}/opengraph-image`,
    description: site.description,
    servesCuisine: ["Hamburgers", "ハンバーガー"],
  };
  if (shop.tel) data.telephone = shop.tel;
  if (shop.address) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: shop.address,
      ...(shop.postalCode ? { postalCode: shop.postalCode } : {}),
      addressCountry: "JP",
    };
  }
  const sameAs = social.map((s) => s.href).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

/** JSON-LD を安全に埋め込むための文字列化（</script> 等をエスケープ） */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}
