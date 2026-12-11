import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true のときは GitHub Pages 用の静的書き出し（プレビュー用）。
 *   - サブパス（/リポジトリ名）で配信するため basePath を設定
 *   - サーバー機能（API・画像最適化・ヘッダー設定）は使えない
 * 通常のビルド（Vercel 等）では従来どおりサーバー機能をすべて使う。
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = isPages
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      poweredByHeader: false,
      images: {
        formats: ["image/avif", "image/webp"],
        qualities: [60, 75, 85],
      },
      async headers() {
        return [{ source: "/:path*", headers: securityHeaders }];
      },
    };

export default nextConfig;
