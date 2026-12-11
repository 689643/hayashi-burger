import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { MenuCard } from "@/components/menu/MenuCard";
import { Draft } from "@/components/ui/primitives";
import { images } from "@/data/images";
import { menu } from "@/data/menu";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "MENU メニュー",
  description: "林ハンバーガー（HAYASHI BURGER）のバーガーメニュー一覧。シグネチャーバーガーをはじめ、こだわりのグルメバーガーをご紹介します。",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <PageHero
        en="Menu"
        ja="メニュー"
        lead="素材の組み合わせと、焼き、重ね方。それぞれに異なる表情を持つバーガーをご用意しています。"
        image={images.pageMenu}
        crumbs={[{ name: "MENU", path: "/menu" }]}
      />
      <section aria-labelledby="burgers" className="bg-ink py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-6 border-b border-ivory/15 pb-10 md:flex-row md:items-end md:justify-between">
            <h2 id="burgers" className="display text-4xl md:text-6xl">Burgers</h2>
            <p className="flex max-w-xl items-start gap-3 text-xs leading-relaxed text-mute">
              <Draft className="mt-0.5 shrink-0" />
              商品名・内容は制作時の仮のものです。価格・原材料・アレルギー情報は確定次第掲載します。
            </p>
          </div>
          <ul className="mt-16 grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {menu.map((item, i) => (
              <Reveal as="li" key={item.slug} delay={(i % 3) * 0.08} className={i % 3 === 1 ? "lg:mt-16" : ""}>
                <MenuCard item={item} priority={i < 3} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section aria-label="アレルギーについて" className="border-t border-ivory/10 bg-ink-2 py-16">
        <div className="container-x grid gap-6 md:grid-cols-[14rem_1fr]">
          <p className="label text-gold">Allergy Information</p>
          <p className="text-sm leading-[2] text-ivory/75">
            アレルギー情報は商品内容の確定後に、商品ごとに掲載します。食物アレルギーをお持ちのお客様は、ご注文の際に必ずスタッフへお申し出ください。
          </p>
        </div>
      </section>
    </>
  );
}
