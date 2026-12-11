import { PageHero } from "@/components/layout/PageHero";
import { Draft } from "@/components/ui/primitives";
import { shop } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "PRIVACY POLICY 個人情報保護方針",
  description: "林ハンバーガー（HAYASHI BURGER）の個人情報保護方針。",
  path: "/privacy",
});

const sections: { title: string; body: (string | string[])[] }[] = [
  {
    title: "1. 基本方針",
    body: [
      `${shop.name}（以下「当店」）は、お客様の個人情報の重要性を認識し、個人情報の保護に関する法律その他の関係法令を遵守するとともに、以下の方針に基づき個人情報を適切に取り扱います。`,
    ],
  },
  {
    title: "2. 取得する個人情報",
    body: ["当店は、お問い合わせフォームのご利用にあたり、次の情報を取得します。", ["お名前", "メールアドレス", "お問い合わせ内容"]],
  },
  {
    title: "3. 利用目的",
    body: ["取得した個人情報は、次の目的の範囲内で利用します。", ["お問い合わせへの回答・ご連絡のため", "当店のサービス向上のため（個人を特定しない形での集計・分析）"]],
  },
  {
    title: "4. 第三者への提供",
    body: ["当店は、法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供しません。"],
  },
  {
    title: "5. 業務の委託",
    body: ["お問い合わせの受付・管理等の業務を外部に委託する場合は、委託先を適切に選定し、個人情報の安全管理が図られるよう必要かつ適切な監督を行います。"],
  },
  {
    title: "6. 安全管理措置",
    body: ["当店は、個人情報への不正アクセス、紛失、破損、改ざん、漏えい等を防止するため、必要かつ適切な安全管理措置を講じます。本サイトでは通信の暗号化（SSL/TLS）を行います。"],
  },
  {
    title: "7. 開示・訂正・削除等",
    body: ["ご本人から個人情報の開示、訂正、利用停止、削除等のご請求があった場合は、ご本人であることを確認のうえ、法令に従い速やかに対応します。"],
  },
  {
    title: "8. アクセス解析等について",
    body: ["本サイトでは、現時点でアクセス解析ツールや広告配信のための Cookie を使用していません。今後導入する場合は、本ポリシーを改定してお知らせします。"],
  },
  {
    title: "9. 本ポリシーの改定",
    body: ["当店は、必要に応じて本ポリシーを改定することがあります。改定後の内容は、本ページに掲載した時点から効力を生じるものとします。"],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero en="Privacy Policy" ja="個人情報保護方針" crumbs={[{ name: "PRIVACY POLICY", path: "/privacy" }]} />
      <section className="bg-ink pb-28 pt-14 md:pb-40 md:pt-20">
        <div className="mx-auto max-w-3xl px-6 md:px-0">
          <p className="mb-14 flex items-start gap-3 border border-gold/40 p-5 text-xs leading-relaxed text-ivory/80">
            <Draft className="mt-0.5 shrink-0" />
            本ポリシーはひな形です。事業者名・所在地・お問い合わせ窓口などの確定後、内容を確認のうえ正式版として公開してください。
          </p>
          <div className="space-y-14">
            {sections.map((s) => (
              <section key={s.title} aria-labelledby={s.title}>
                <h2 id={s.title} className="mincho border-b border-ivory/15 pb-4 text-lg">
                  {s.title}
                </h2>
                <div className="mt-6 space-y-4 text-sm leading-[2.1] text-ivory/80">
                  {s.body.map((b, i) =>
                    Array.isArray(b) ? (
                      <ul key={i} className="list-disc space-y-1 pl-6 marker:text-gold">
                        {b.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={i}>{b}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
            <section aria-labelledby="contact-window">
              <h2 id="contact-window" className="mincho border-b border-ivory/15 pb-4 text-lg">10. お問い合わせ窓口</h2>
              <dl className="mt-6 space-y-2 text-sm leading-[2] text-ivory/80">
                <div className="flex gap-4"><dt className="w-20 shrink-0 text-mute">事業者名</dt><dd>{shop.name}</dd></div>
                <div className="flex gap-4"><dt className="w-20 shrink-0 text-mute">所在地</dt><dd className="flex items-center gap-2">{shop.address ?? <>確定次第掲載 <Draft /></>}</dd></div>
                <div className="flex gap-4"><dt className="w-20 shrink-0 text-mute">窓口</dt><dd>本サイトのお問い合わせフォーム</dd></div>
              </dl>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
