import { images, type SiteImage } from "./images";

/**
 * 商品データ
 *
 * ⚠ 商品名・説明文・構成は制作用の「仮」です。
 *   - price: 未確定のため null（サイト上は「価格未定」と表示）
 *   - allergens: 未確定のため null（サイト上は「確定後に掲載」と表示）
 *   - components: 想定構成（仮）。実際のレシピに合わせて修正してください。
 *   確定した項目から値を入れ、`draft` を false にしてください。
 */

export type MenuItem = {
  slug: string;
  no: string;
  name: string;
  nameJa: string;
  lead: string;
  description: string;
  /** 税込価格（円）。未確定は null */
  price: number | null;
  /** 想定構成（仮） */
  components: string[];
  /** 特定原材料等。未確定は null */
  allergens: string[] | null;
  image: SiteImage;
  draft: boolean;
};

export const menu: MenuItem[] = [
  {
    slug: "hayashi-signature",
    no: "01",
    name: "HAYASHI SIGNATURE BURGER",
    nameJa: "林シグネチャーバーガー",
    lead: "店の名を冠した、最初に味わってほしい一品。",
    description:
      "パティ、バンズ、チーズ、野菜、ソース。それぞれの持ち味が一口の中で重なり合うように、全体のバランスから組み立てたシグネチャー。HAYASHI BURGER の考え方を、もっとも素直に表すバーガーです。",
    price: null,
    components: ["ビーフパティ", "バンズ", "チーズ", "レタス", "トマト", "オニオン", "ハウスソース"],
    allergens: null,
    image: images.menuSignature,
    draft: true,
  },
  {
    slug: "double-cheese",
    no: "02",
    name: "DOUBLE CHEESE BURGER",
    nameJa: "ダブルチーズバーガー",
    lead: "二枚のパティと、とろけるチーズの重なり。",
    description:
      "パティとチーズを二層に重ねた、食べ応えのある一品。焼き目の香ばしさと、熱でとろけたチーズのコクを、厚みのある一口でまっすぐに味わえます。",
    price: null,
    components: ["ビーフパティ ×2", "チーズ ×2", "バンズ", "ピクルス", "オニオン", "ソース"],
    allergens: null,
    image: images.menuDouble,
    draft: true,
  },
  {
    slug: "classic",
    no: "03",
    name: "CLASSIC BURGER",
    nameJa: "クラシックバーガー",
    lead: "基本に忠実だからこそ、差が出る。",
    description:
      "飾らない構成で、素材と焼きの確かさを味わうクラシック。シンプルだからこそ、一つひとつの工程に丁寧に向き合います。",
    price: null,
    components: ["ビーフパティ", "バンズ", "レタス", "トマト", "オニオン", "ソース"],
    allergens: null,
    image: images.menuClassic,
    draft: true,
  },
  {
    slug: "bacon-cheese",
    no: "04",
    name: "BACON CHEESE BURGER",
    nameJa: "ベーコンチーズバーガー",
    lead: "香ばしさと塩気が、肉の旨みを引き立てる。",
    description:
      "カリッと焼いたベーコンの香ばしさと塩気、チーズのまろやかさ。パティの旨みをもう一段引き上げる、力強い組み合わせです。",
    price: null,
    components: ["ビーフパティ", "ベーコン", "チーズ", "バンズ", "オニオン", "ソース"],
    allergens: null,
    image: images.menuBacon,
    draft: true,
  },
  {
    slug: "avocado",
    no: "05",
    name: "AVOCADO BURGER",
    nameJa: "アボカドバーガー",
    lead: "なめらかなコクと、軽やかな後味。",
    description:
      "アボカドのなめらかなコクが、パティの力強さをやさしく包み込む一品。野菜のみずみずしさとともに、最後まで軽やかに味わえます。",
    price: null,
    components: ["ビーフパティ", "アボカド", "バンズ", "トマト", "レタス", "ソース"],
    allergens: null,
    image: images.menuAvocado,
    draft: true,
  },
  {
    slug: "special",
    no: "06",
    name: "SPECIAL BURGER",
    nameJa: "スペシャルバーガー",
    lead: "その時々の発想を、一つのバーガーに。",
    description:
      "定番とは異なる素材や組み合わせに挑む、特別な一品。内容は確定次第、こちらでご案内します。",
    price: null,
    components: ["内容は確定次第掲載"],
    allergens: null,
    image: images.menuSpecial,
    draft: true,
  },
];

export const getMenuItem = (slug: string) => menu.find((m) => m.slug === slug);

export const formatPrice = (price: number | null) =>
  price == null ? null : `¥${price.toLocaleString("ja-JP")}`;
