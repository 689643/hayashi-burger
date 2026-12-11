import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo, Draft } from "@/components/ui/primitives";
import { formatDate, type NewsPost } from "@/data/news";

export function NewsList({ posts, withImage = false, tone = "dark" }: { posts: NewsPost[]; withImage?: boolean; tone?: "dark" | "light" }) {
  const line = tone === "dark" ? "border-ivory/15" : "border-ink/15";
  const sub = tone === "dark" ? "text-mute" : "text-mute-dark";
  return (
    <ul className={`border-t ${line}`}>
      {posts.map((p) => (
        <li key={p.slug} className={`border-b ${line}`}>
          <Link href={`/news/${p.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-6 py-7 md:grid-cols-[auto_1fr_auto] md:gap-10 md:py-9">
            {withImage && (
              <div className="relative col-span-2 aspect-[16/9] overflow-hidden md:col-span-1 md:aspect-[4/3] md:w-56">
                <Photo image={p.image} fill sizes="(min-width: 768px) 14rem, 100vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-105" />
              </div>
            )}
            <div className={withImage ? "" : "md:col-span-2"}>
              <div className="mb-3 flex flex-wrap items-center gap-4">
                <time dateTime={p.date} className={`label !tracking-[0.2em] ${sub}`}>
                  {formatDate(p.date)}
                </time>
                <span className="label !text-[0.6rem] border border-current px-2 py-0.5 text-gold">{p.category}</span>
                {p.sample && <Draft>サンプル</Draft>}
              </div>
              <h3 className="mincho text-base leading-relaxed transition-colors duration-500 group-hover:text-gold md:text-lg">{p.title}</h3>
            </div>
            <ArrowRight aria-hidden className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={1.25} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
