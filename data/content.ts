import { images, type SiteImage } from "./images";

/**
 * ブランド表現のためのコンセプト文章
 *
 * ⚠ ここにある文章は「ブランドの考え方」を表すコンセプトコピーです。
 *   産地・製法・無添加・手作りなど、確認できていない事実は断定していません。
 *   実際の取り組みが確定したら、具体的な内容に書き換えてください。
 */

export type QualityItem = {
  key: string;
  label: string;
  ja: string;
  title: string;
  text: string;
  image: SiteImage;
};

export const quality: QualityItem[] = [
  {
    key: "beef",
    label: "BEEF",
    ja: "パティ",
    title: "主役にふさわしい、肉の旨み。",
    text: "バーガーの印象を決めるのはパティ。肉の旨みと食感、焼いたときの香りを大切に、主役としての存在感を追求します。",
    image: images.qualityBeef,
  },
  {
    key: "buns",
    label: "BUNS",
    ja: "バンズ",
    title: "すべてを受け止める、土台として。",
    text: "パティや野菜、ソースの味わいを受け止め、最後の一口までまとめ上げるバンズ。香ばしさと食感のバランスを考えて選びます。",
    image: images.qualityBuns,
  },
  {
    key: "vegetables",
    label: "VEGETABLES",
    ja: "野菜",
    title: "みずみずしさが、味を引き締める。",
    text: "肉の力強さに、野菜のみずみずしさと歯ざわりを添えて。全体の味わいを軽やかに整える大切な存在です。",
    image: images.qualityVegetables,
  },
  {
    key: "sauce",
    label: "SAUCE",
    ja: "ソース",
    title: "全体をひとつに結ぶ、味の要。",
    text: "素材それぞれの個性をつなぎ、一つの料理としてまとめるのがソースの役割。主張しすぎず、物足りなくもない一点を探ります。",
    image: images.qualitySauce,
  },
  {
    key: "cooking",
    label: "COOKING",
    ja: "調理",
    title: "一つずつ、目の前の一つに向き合う。",
    text: "焼き加減、温度、組み立てる順番。注文ごとに目の前の一つと向き合い、いちばん美味しい状態でお出しすることを目指します。",
    image: images.qualityCooking,
  },
];

export type CraftStep = { no: string; label: string; title: string; text: string; image: SiteImage };

export const craft: CraftStep[] = [
  {
    no: "01",
    label: "PREPARE",
    title: "仕込む",
    text: "その日の営業に向けて、素材の状態を確かめながら準備を整える。すべてはここから始まります。",
    image: images.craftShape,
  },
  {
    no: "02",
    label: "SEAR",
    title: "焼き上げる",
    text: "高温の鉄板でパティに焼き目をつけ、香ばしさと肉汁を閉じ込める。最も集中する瞬間です。",
    image: images.craftSmash,
  },
  {
    no: "03",
    label: "FIRE",
    title: "火と向き合う",
    text: "火加減と時間を見極め、パティの状態に合わせて仕上げていく。同じ一枚は二つとありません。",
    image: images.craftFlame,
  },
  {
    no: "04",
    label: "BUILD",
    title: "組み上げる",
    text: "温度が落ちないうちに、食べやすさと見た目を考えて一層ずつ重ねる。一つの料理として仕上げます。",
    image: images.craftAssemble,
  },
];

export const philosophy = {
  heading: "一つのバーガーに、妥協しない。",
  paragraphs: [
    "たくさん作るよりも、一つを美味しく。",
    "HAYASHI BURGER が大切にしているのは、目の前の一つのバーガーです。食材を選び、火を入れ、重ね、お出しする。そのすべての工程を、一つの料理として丁寧に積み重ねていきます。",
    "一つの店だからこそできること。一人ひとりのお客様の顔が見える距離で、特別な食事の時間をお届けしたいと考えています。",
  ],
  values: [
    { en: "GOURMET", ja: "本格的なグルメバーガー" },
    { en: "INGREDIENTS", ja: "素材を大切にする姿勢" },
    { en: "CRAFT", ja: "丁寧な調理" },
    { en: "DETAIL", ja: "一つひとつへのこだわり" },
    { en: "WARMTH", ja: "個人店ならではの温かみ" },
    { en: "MOMENT", ja: "特別な食事の時間" },
  ],
};

export type GalleryItem = { image: SiteImage; category: "BURGER" | "INGREDIENT" | "CRAFT" | "SHOP"; span: "tall" | "wide" | "square" | "large" };

export const gallery: GalleryItem[] = [
  { image: images.gTall, category: "BURGER", span: "large" },
  { image: images.gSpices, category: "INGREDIENT", span: "square" },
  { image: images.gFire, category: "CRAFT", span: "tall" },
  { image: images.gDarkCheese, category: "BURGER", span: "square" },
  { image: images.gDining, category: "SHOP", span: "wide" },
  { image: images.gTomatoes, category: "INGREDIENT", span: "square" },
  { image: images.gRedBun, category: "BURGER", span: "tall" },
  { image: images.gGrill, category: "CRAFT", span: "square" },
  { image: images.gBrioche, category: "INGREDIENT", span: "square" },
  { image: images.gStack, category: "BURGER", span: "wide" },
  { image: images.gKitchen, category: "CRAFT", span: "tall" },
  { image: images.gPatty, category: "BURGER", span: "square" },
  { image: images.gClassic2, category: "BURGER", span: "square" },
];
