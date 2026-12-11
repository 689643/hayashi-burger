import { PageHero } from "@/components/layout/PageHero";
import { NewsList } from "@/components/news/NewsList";
import { Reveal } from "@/components/ui/Reveal";
import { sortedNews } from "@/data/news";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "NEWS お知らせ",
  description: "林ハンバーガー（HAYASHI BURGER）からのお知らせ。新商品、季節限定商品、営業情報などをお届けします。",
  path: "/news",
});

export default function NewsPage() {
  const posts = sortedNews();
  return (
    <>
      <PageHero en="News" ja="お知らせ" crumbs={[{ name: "NEWS", path: "/news" }]} />
      <section aria-label="お知らせ一覧" className="bg-ink pb-28 pt-12 md:pb-36 md:pt-16">
        <div className="container-x">
          <Reveal>
            <NewsList posts={posts} withImage />
          </Reveal>
          <p className="mt-10 text-xs text-mute">※「サンプル」と表示された記事は、レイアウト確認用の仮の記事です。</p>
        </div>
      </section>
    </>
  );
}
