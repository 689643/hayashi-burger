import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "CONTACT お問い合わせ",
  description: "林ハンバーガー（HAYASHI BURGER）へのお問い合わせはこちらのフォームから。",
  path: "/contact",
});

export default function ContactPage() {
  // 送信先の設定有無（ビルド時に判定。環境変数を変更したら再デプロイしてください）
  const configured = process.env.GITHUB_PAGES !== "true" && Boolean(process.env.CONTACT_FORWARD_ENDPOINT);
  return (
    <>
      <PageHero en="Contact" ja="お問い合わせ" crumbs={[{ name: "CONTACT", path: "/contact" }]} />
      <section aria-label="お問い合わせフォーム" className="bg-ink pb-28 pt-14 md:pb-40 md:pt-20">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mincho text-lg leading-[2]">
              ご質問・ご相談は、
              <br />
              下記フォームよりお送りください。
            </p>
            <ul className="mt-8 space-y-3 text-xs leading-[1.9] text-ivory/65">
              <li>・内容を確認のうえ、ご入力のメールアドレスへご連絡いたします。</li>
              <li>・ご予約や当日のお問い合わせへの即時の対応は、フォームでは承っておりません。</li>
              <li>・お預かりした個人情報は、プライバシーポリシーに基づき適切に取り扱います。</li>
            </ul>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm configured={configured} />
          </div>
        </div>
      </section>
    </>
  );
}
