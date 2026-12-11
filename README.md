# HAYASHI BURGER 公式サイト

林ハンバーガー（HAYASHI BURGER）の公式ブランドサイトです。
Next.js 16（App Router）/ React 19 / TypeScript / Tailwind CSS v4 / Framer Motion / Lucide で構築しています。

## 起動

```bash
npm install
npm run dev      # http://localhost:3100
npm run build && npm start   # 本番ビルド
```

## ⚠ 公開前に差し替えが必要なもの（仮データ一覧）

サイト上では未確定の情報に「仮」バッジ、または「確定次第掲載」を表示しています。

| 項目 | 場所 | 現状 |
| --- | --- | --- |
| 写真（47枚すべて） | `public/images/*.jpg`、一覧は `data/images.ts` | Unsplash の仮素材（Unsplash License）。実店舗・実商品の写真ではありません |
| 商品名・説明・構成 | `data/menu.ts` | 制作用の仮。`draft: true` |
| 価格 | `data/menu.ts` の `price` | `null`（「価格未定」と表示） |
| アレルギー情報 | `data/menu.ts` の `allergens` | `null`（「確定後に掲載」と表示） |
| 店舗情報（住所・電話・営業時間・定休日・アクセス・席数・支払い） | `data/site.ts` の `shop` | すべて `null` |
| Google マップ | `data/site.ts` の `shop.mapQuery` | `null`（地図の代わりに案内を表示） |
| SNS リンク | `data/site.ts` の `social` | 未設定（表示されません） |
| お知らせ記事 | `data/news.ts` | レイアウト確認用のサンプル（`sample: true`） |
| プライバシーポリシー | `app/privacy/page.tsx` | ひな形。事業者情報確定後に内容確認が必要 |
| ブランド紹介・こだわりの文章 | `data/content.ts` | 考え方を表すコンセプト文。産地・製法・受賞歴などの事実は書いていません |

### 写真の差し替え

`public/images/` の同名ファイル（例：`hero.jpg`、`menuSignature.jpg`）を撮影した写真で上書きし、
`data/images.ts` の該当エントリの `placeholder` を `false` にしてください。
Next.js が表示サイズに合わせて自動で AVIF / WebP に変換して配信します。

### 店舗情報の反映

`data/site.ts` の `shop` に値を入れると、フッター・店舗ページ・トップページ・構造化データ（JSON-LD）に自動で反映されます。
`null` の項目は構造化データに出力されません。

## プレビュー公開（GitHub Pages）

`master` に push すると GitHub Actions（`.github/workflows/pages.yml`）が静的書き出しを行い、
https://689643.github.io/hayashi-burger/ に自動公開します。

- 静的配信のため **お問い合わせの送信は動作しません**（フォームは「送信先準備中」と表示）。
- 画像の自動最適化（WebP/AVIF）は行われず、元の JPEG がそのまま配信されます。
- 本番運用は Vercel など Next.js のサーバー機能が使えるホスティングを推奨します（設定変更は不要）。
- ローカルで同じ書き出しを試す場合：`GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/hayashi-burger npx next build`（出力は `out/`）

## お問い合わせフォーム

- 入力チェック → 確認画面 → 送信 → 完了画面の流れです。
- **送信先が未設定の間は送信を受け付けません**（「送信できませんでした」と表示し、完了画面には進みません）。
- 送信先を設定するには `.env.local`（本番はホスティングの環境変数）に以下を設定します。サーバー側から JSON を POST します。

```
NEXT_PUBLIC_SITE_URL=https://（本番ドメイン）
CONTACT_FORWARD_ENDPOINT=https://（受け取り用の API / フォームサービスの URL）
CONTACT_FORWARD_TOKEN=（任意。Authorization: Bearer として送信）
```

- スパム対策：ハニーポット、入力開始からの経過時間チェック、IP 単位のレート制限（メモリ内・簡易）、同一オリジンチェック。
  複数サーバーで運用する場合は、レート制限を外部ストアに置き換えるか、送信先サービス側の対策も併用してください。

## ロゴ

- ベクターデータ：`lib/brand-paths.ts`（フォント非依存の手描きパス）
- React コンポーネント：`components/brand/Logo.tsx`（横長ロゴ / 日本語ロゴ / シンボルマーク / 縦組み）
- SVG ファイル（背景透過・ink / ivory / gold の 3 色）：`public/brand/`
- ファビコン：`app/icon.svg`
- 再書き出し：`node scripts/build-brand.ts`

## ディレクトリ

```
app/         ページ（HOME, ABOUT, MENU, MENU DETAIL, QUALITY, GALLERY, NEWS, NEWS DETAIL, SHOP, CONTACT, PRIVACY）
             sitemap.ts / robots.ts / opengraph-image.tsx / icon.svg / api/contact
components/  共通コンポーネント（brand, layout, sections, menu, gallery, news, shop, contact, ui）
data/        商品・店舗・お知らせ・画像・コンセプト文章（ここを編集すれば内容が変わります）
lib/         SEO・フォーム検証・ロゴのパスデータ
public/      画像・ロゴ SVG
styles/      グローバル CSS（デザイントークン）
scripts/     ロゴ書き出し・仮素材取得
```
