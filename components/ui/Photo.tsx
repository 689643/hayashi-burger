"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";
import type { SiteImage } from "@/data/images";
import { asset } from "@/lib/asset";

/**
 * Unsplash（imgix）用ローダー
 * 仮素材は Unsplash の CDN から、表示幅に合わせたサイズ・WebP/AVIF で直接配信する。
 * public/images/ のオリジナル写真に差し替えた場合は、Next.js 標準の最適化（WebP/AVIF）が使われる。
 */
const unsplashLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  return url.toString();
};

export const loaderFor = (src: string) => (src.startsWith("https://images.unsplash.com/") ? unsplashLoader : undefined);

type PhotoProps = Omit<ImageProps, "src" | "alt" | "loader"> & { image: SiteImage; alt?: string };

export function Photo({ image, alt, sizes = "100vw", quality = 75, ...rest }: PhotoProps) {
  return <Image src={asset(image.src)} alt={alt ?? image.alt} sizes={sizes} quality={quality} loader={loaderFor(image.src)} {...rest} />;
}
