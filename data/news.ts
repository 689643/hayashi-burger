import { images, type SiteImage } from "./images";

/**
 * お知らせデータ
 *
 * ⚠ 以下はレイアウト確認用のサンプル記事です（`sample: true`）。
 *   実際の日付・内容ではありません。公開前に削除または差し替えてください。
 *   本文は段落ごとの配列で管理します（HTML は使わず、XSS の心配がない形式）。
 */

export type NewsCategory = "NEW ITEM" | "SEASONAL" | "INFORMATION" | "NOTICE";

export type NewsPost = {
  slug: string;
  date: string; // YYYY-MM-DD
  category: NewsCategory;
  title: string;
  excerpt: string;
  body: string[];
  image: SiteImage;
  sample: boolean;
};

export const news: NewsPost[] = [
  {
    slug: "website-open",
    date: "2026-12-01",
    category: "INFORMATION",
    title: "公式ウェブサイトを公開しました",
    excerpt: "HAYASHI BURGER の公式ウェブサイトを公開しました。メニューや店舗の情報を順次お届けします。",
    body: [
      "HAYASHI BURGER の公式ウェブサイトを公開しました。",
      "このサイトでは、メニュー、素材へのこだわり、店舗情報、最新のお知らせをお届けしていきます。",
      "店舗の詳細情報や商品の価格などは、確定次第こちらでご案内します。",
    ],
    image: images.newsSite,
    sample: true,
  },
  {
    slug: "seasonal-burger",
    date: "2026-11-20",
    category: "SEASONAL",
    title: "季節限定バーガーのご案内（サンプル記事）",
    excerpt: "季節の素材を取り入れた限定バーガーのお知らせを掲載する際のサンプル記事です。",
    body: [
      "こちらは季節限定商品のお知らせを掲載する際のレイアウトサンプルです。",
      "実際の商品名、内容、提供期間、価格は決定次第掲載します。",
    ],
    image: images.newsSeasonal,
    sample: true,
  },
  {
    slug: "business-hours",
    date: "2026-11-10",
    category: "NOTICE",
    title: "営業時間に関するお知らせ（サンプル記事）",
    excerpt: "営業時間の変更や臨時休業のお知らせを掲載する際のサンプル記事です。",
    body: [
      "こちらは営業時間の変更や臨時休業をお知らせする際のレイアウトサンプルです。",
      "実際の営業時間・定休日は、店舗情報ページにて確定次第掲載します。",
    ],
    image: images.newsHours,
    sample: true,
  },
  {
    slug: "new-menu",
    date: "2026-11-01",
    category: "NEW ITEM",
    title: "新メニュー登場のお知らせ（サンプル記事）",
    excerpt: "新商品の発売をお知らせする際のサンプル記事です。",
    body: [
      "こちらは新商品のお知らせを掲載する際のレイアウトサンプルです。",
      "商品写真、商品説明、価格、提供開始日などを掲載できます。",
    ],
    image: images.newsOpen,
    sample: true,
  },
];

export const sortedNews = () => [...news].sort((a, b) => (a.date < b.date ? 1 : -1));
export const getNews = (slug: string) => news.find((n) => n.slug === slug);
export const formatDate = (d: string) => d.replaceAll("-", ".");
