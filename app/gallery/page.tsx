import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { gallery } from "@/data/content";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "GALLERY ギャラリー",
  description: "林ハンバーガー（HAYASHI BURGER）の商品、食材、調理、店舗の写真ギャラリー。",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        en="Gallery"
        ja="ギャラリー"
        lead="バーガー、食材、調理、店舗。HAYASHI BURGER の風景を写真でご覧ください。"
        image={images.pageGallery}
        crumbs={[{ name: "GALLERY", path: "/gallery" }]}
      />
      <section aria-label="写真一覧" className="bg-ink py-20 md:py-28">
        <div className="container-x">
          <GalleryGrid items={gallery} filterable />
          <p className="mt-10 text-xs text-mute">写真をクリック（タップ）すると拡大表示します。キーボードの ← → で前後の写真に移動できます。掲載写真はイメージ（仮素材）です。</p>
        </div>
      </section>
    </>
  );
}
