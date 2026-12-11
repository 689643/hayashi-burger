/**
 * サイト・店舗の基本情報
 *
 * ── 確定情報と仮情報の扱い ─────────────────────────────
 *  値が `null` の項目は「未確定」です。サイト上では「確定次第掲載」と表示され、
 *  構造化データ（JSON-LD）にも出力されません。
 *  確定したら値を入れるだけで、全ページ・フッター・構造化データに反映されます。
 * ─────────────────────────────────────────────
 */

export const site = {
  name: "HAYASHI BURGER",
  nameJa: "林ハンバーガー",
  tagline: "THE ART OF BURGER.",
  subcopy: "本物の美味しさを、一つのバーガーに。",
  concept: "一つのバーガーに、妥協しない。",
  description:
    "林ハンバーガー（HAYASHI BURGER）は、一つのバーガーに妥協しない、個人経営のグルメバーガー専門店です。食材、調理、味、見た目、そして店で過ごす時間まで。一つひとつを丁寧に仕立てます。",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3100",
  locale: "ja_JP",
};

export const nav = [
  { href: "/", label: "HOME", ja: "ホーム" },
  { href: "/about", label: "ABOUT", ja: "ブランド紹介" },
  { href: "/menu", label: "MENU", ja: "メニュー" },
  { href: "/quality", label: "QUALITY", ja: "素材とこだわり" },
  { href: "/gallery", label: "GALLERY", ja: "ギャラリー" },
  { href: "/news", label: "NEWS", ja: "お知らせ" },
  { href: "/shop", label: "SHOP", ja: "店舗情報" },
  { href: "/contact", label: "CONTACT", ja: "お問い合わせ" },
] as const;

export type ShopInfo = {
  name: string;
  nameEn: string;
  address: string | null;
  postalCode: string | null;
  tel: string | null;
  hours: { label: string; time: string }[] | null;
  closed: string | null;
  access: string[] | null;
  seats: string | null;
  payment: string | null;
  /** Google マップ埋め込み用の検索語（住所確定後に設定。例："林ハンバーガー 〇〇市〇〇町1-2-3"） */
  mapQuery: string | null;
};

/** 店舗情報（1 店舗）— 未確定の項目は null のまま */
export const shop: ShopInfo = {
  name: "林ハンバーガー",
  nameEn: "HAYASHI BURGER",
  address: null,
  postalCode: null,
  tel: null,
  hours: null,
  closed: null,
  access: null,
  seats: null,
  payment: null,
  mapQuery: null,
};

/** SNS — URL 未設定のものは表示されません */
export const social: { label: string; href: string | null; handle?: string }[] = [
  { label: "Instagram", href: null },
  { label: "X", href: null },
  { label: "Facebook", href: null },
];

export const PENDING_TEXT = "確定次第掲載";
