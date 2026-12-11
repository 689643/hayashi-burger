/**
 * 画像レジストリ
 *
 * ⚠ 現在の写真はすべて Unsplash（Unsplash License・商用利用可）の「仮素材」です。
 *    HAYASHI BURGER の実際の商品・店舗を撮影したものではありません。
 *    公開前に、店舗で撮影したオリジナル写真へ差し替えてください。
 *
 * 差し替え方法：
 *   public/images/ の同名ファイル（例：hero.jpg）を、撮影したオリジナル写真で上書きするだけで
 *   サイト全体に反映されます。Next.js が表示サイズに合わせて自動で WebP / AVIF に変換・配信します。
 *   差し替えたエントリは placeholder を false にしてください。
 *   （仮素材の再取得：bash scripts/fetch-placeholder-photos.sh）
 *
 * サイト内で同じ写真を使い回さないため、1 エントリ = 1 か所での使用を原則とします。
 */

export type SiteImage = {
  src: string;
  alt: string;
  /** 仮素材かどうか（オリジナル写真に差し替えたら false に） */
  placeholder: boolean;
  credit?: string;
};

const photo = (file: string, unsplashId: string, alt: string): SiteImage => ({
  src: `/images/${file}.jpg`,
  alt,
  placeholder: true,
  credit: `Unsplash photo-${unsplashId}`,
});

export const images = {
  // HERO / ブランド
  hero: photo("hero", "1607013251379-e6eecfffe234", "暗い背景に浮かび上がる、厚みのあるビーフパティを重ねたチーズバーガー"),
  brandNight: photo("brandNight", "1783099500460-15db4038e4a0", "夜のテーブルに置かれたグルメバーガーとカクテル"),
  brandHands: photo("brandHands", "1529565214304-a882ebc5a8e6", "両手で持ち上げたチーズバーガー"),

  // 下層ページのヘッダー
  pageMenu: photo("pageMenu", "1700835880280-a0184101b9c8", "黒い背景に浮かぶ、ベーコンとレタスを挟んだチーズバーガー"),
  pageQuality: photo("pageQuality", "1783632666154-d0abd0a39030", "きめ細かな赤身肉の質感"),
  pageGallery: photo("pageGallery", "1547584370-2cc98b8b8dc8", "浅い被写界深度で撮影したハンバーガー"),
  aboutTable: photo("aboutTable", "1550547660-d9450f859349", "木のトレイに載せた野菜たっぷりのバーガー"),

  // PHILOSOPHY
  philosophyMain: photo("philosophyMain", "1761315413254-af7ca4929a1a", "ナイフを添えて手で支えられたグルメバーガー"),
  philosophySub: photo("philosophySub", "1499028344343-cd173ffc68a9", "黒い布地の上、ナイフで留められたハンバーガー"),

  // MENU（商品ごとに別画像）
  menuSignature: photo("menuSignature", "1568901346375-23c9450c58cd", "艶のあるバンズにパティ、チーズ、野菜を重ねたシグネチャーバーガー"),
  menuDouble: photo("menuDouble", "1572802419224-296b0aeee0d9", "パティを二枚重ねたダブルチーズバーガー"),
  menuClassic: photo("menuClassic", "1571091718767-18b5b1457add", "レタス、トマト、玉ねぎを挟んだクラシックなバーガー"),
  menuBacon: photo("menuBacon", "1553979459-d2229ba7433b", "パティと香ばしい具材を重ねたバーガーのクローズアップ"),
  menuAvocado: photo("menuAvocado", "1674876105548-520cc1e2c82a", "アボカドやトマトとともに並べたバーガー"),
  menuSpecial: photo("menuSpecial", "1582196016295-f8c8bd4b3a99", "黒いバンズで仕立てたスペシャルバーガー"),

  // QUALITY
  qualityIntro: photo("qualityIntro", "1625813506062-0aeb1d7a094b", "具材が一層ずつ宙に浮かぶ、分解されたチーズバーガー"),
  qualityBeef: photo("qualityBeef", "1612078894671-f11ba41d713e", "木のまな板に並ぶ成形前のビーフパティ"),
  qualityBuns: photo("qualityBuns", "1588861472194-6883d8b5e552", "焼き上がったバンズ"),
  qualityVegetables: photo("qualityVegetables", "1603631139000-3551fc21cf8d", "みずみずしい赤いトマト"),
  qualitySauce: photo("qualitySauce", "1499126167718-c87f5c1387e8", "白い器にソースを注ぐ手元"),
  qualityCooking: photo("qualityCooking", "1609806838045-ead77bbe70e9", "鉄板の上で焼き色をつけるパティ"),

  // CRAFT（工程）
  craftShape: photo("craftShape", "1644447295447-31af467e866a", "パティを一つずつ成形する手元"),
  craftSmash: photo("craftSmash", "1789878559938-5900cc53df85", "平らな鉄板でパティを押し焼きする様子"),
  craftFlame: photo("craftFlame", "1789243596878-489b9420c010", "炎の上がるグリルでパティを焼く様子"),
  craftAssemble: photo("craftAssemble", "1530554764233-e79e16c91d08", "具材を一層ずつ組み上げていくバーガー"),
  craftKitchen: photo("craftKitchen", "1701758817395-3d3cca9737af", "厨房で料理を仕上げる料理人"),

  // SHOP
  shopMain: photo("shopMain", "1776763255189-3c8237aec808", "温かな照明に包まれたレストランの客席"),
  shopCounter: photo("shopCounter", "1780805664802-dd796d5950c6", "木のルーバーとペンダントライトが印象的なカウンター"),
  shopStools: photo("shopStools", "1790689893592-ff997f2fca1b", "薄暗いカウンターに並ぶ木製のスツール"),
  shopLights: photo("shopLights", "1740149190825-71a3ded55f06", "壁の灯りが静かに照らす空間"),

  // GALLERY
  gRedBun: photo("gRedBun", "1596662951482-0c4ba74a6df6", "赤みを帯びたバンズのバーガー"),
  gDarkCheese: photo("gDarkCheese", "1678110707493-8d05425137ac", "黒い皿に置かれたチーズバーガー"),
  gPatty: photo("gPatty", "1550317138-10000687a72b", "パティの断面が見えるバーガー"),
  gStack: photo("gStack", "1595531172949-30922c28a240", "パティとレタスを重ねたバーガー"),
  gClassic2: photo("gClassic2", "1603064752734-4c48eff53d05", "レタスとトマトを挟んだバーガー"),
  gTall: photo("gTall", "1572448862527-d3c904757de6", "高く積み上げたダブルパティバーガー"),
  gSpices: photo("gSpices", "1553267574-277716d448fb", "まな板の上に並ぶスパイス"),
  gFire: photo("gFire", "1627947063935-55577ec3c2e1", "炎の上で焼かれる食材"),
  gTomatoes: photo("gTomatoes", "1606153658664-f90bf92a1ced", "黒い器に盛られたトマト"),
  gBrioche: photo("gBrioche", "1624772423353-342e62547cd8", "トレイに並ぶ焼きたてのパン"),
  gDining: photo("gDining", "1680209668065-26985bc92268", "テーブルが並ぶ落ち着いた店内"),
  gGrill: photo("gGrill", "1613628068926-0a5562f4aa9e", "グリルで焼き上がる肉のクローズアップ"),
  gKitchen: photo("gKitchen", "1754348857943-775cb1af03bc", "薄暗い厨房に立つ人影"),

  // NEWS
  newsSeasonal: photo("newsSeasonal", "1757834787931-ddd70f3379a5", "レタスとトマトのジューシーなチーズバーガー"),
  newsHours: photo("newsHours", "1621494547944-5ddbc84514b2", "コンロの上の黒いフライパン"),
  newsOpen: photo("newsOpen", "1610440042657-612c34d95e9f", "レタスとトマトを挟んだハンバーガー"),
  newsSite: photo("newsSite", "1586190848861-99aa4a171e90", "トマトとレタスを重ねたハンバーガー"),
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
