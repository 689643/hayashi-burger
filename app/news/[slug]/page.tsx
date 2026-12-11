import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Draft, Photo } from "@/components/ui/primitives";
import { JsonLd } from "@/components/ui/JsonLd";
import { formatDate, getNews, sortedNews } from "@/data/news";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sortedNews().map((n) => ({ slug: n.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getNews(slug);
  if (!post) return {};
  return pageMeta({ title: post.title, description: post.excerpt, path: `/news/${post.slug}` });
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getNews(slug);
  if (!post) notFound();

  const list = sortedNews();
  const idx = list.findIndex((n) => n.slug === slug);
  const newer = list[idx - 1];
  const older = list[idx + 1];

  return (
    <>
      {!post.sample && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: post.title,
            datePublished: post.date,
            publisher: { "@type": "Organization", name: site.name },
          }}
        />
      )}
      <article className="bg-ink pb-28 pt-28 md:pb-36 md:pt-40">
        <div className="container-x">
          <Breadcrumbs
            items={[
              { name: "NEWS", path: "/news" },
              { name: post.title, path: `/news/${post.slug}` },
            ]}
          />
        </div>
        <div className="mx-auto mt-14 max-w-3xl px-6 md:px-0">
          <Reveal>
            <div className="flex flex-wrap items-center gap-4">
              <time dateTime={post.date} className="label !tracking-[0.2em] text-mute">{formatDate(post.date)}</time>
              <span className="label !text-[0.6rem] border border-current px-2 py-0.5 text-gold">{post.category}</span>
              {post.sample && <Draft>サンプル記事</Draft>}
            </div>
            <h1 className="mincho mt-8 text-[1.6rem] leading-[1.7] md:text-[2.2rem]">{post.title}</h1>
          </Reveal>
          <Reveal delay={0.1} className="relative mt-12 aspect-[16/9] overflow-hidden">
            <Photo image={post.image} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.2} className="mt-12 space-y-6 text-[0.95rem] leading-[2.2] text-ivory/85">
            {post.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <nav aria-label="前後のお知らせ" className="mt-20 grid grid-cols-2 border-y border-ivory/15">
            {older ? (
              <Link href={`/news/${older.slug}`} className="group flex flex-col gap-2 py-6 pr-4">
                <span className="label flex items-center gap-2 text-mute">
                  <ArrowLeft aria-hidden className="h-3.5 w-3.5" strokeWidth={1.25} /> Older
                </span>
                <span className="mincho text-sm leading-relaxed group-hover:text-gold">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link href={`/news/${newer.slug}`} className="group flex flex-col items-end gap-2 border-l border-ivory/15 py-6 pl-4 text-right">
                <span className="label flex items-center gap-2 text-mute">
                  Newer <ArrowRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.25} />
                </span>
                <span className="mincho text-sm leading-relaxed group-hover:text-gold">{newer.title}</span>
              </Link>
            ) : (
              <span className="border-l border-ivory/15" />
            )}
          </nav>
          <div className="mt-14 flex justify-center">
            <Button href="/news">All News</Button>
          </div>
        </div>
      </article>
    </>
  );
}
