/**
 * ロゴ SVG 書き出しスクリプト
 *   node scripts/build-brand.ts
 * lib/brand-paths.ts のベクターデータから、背景透過の SVG を public/brand/ と app/ に書き出します。
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { KANA, LATIN, MONOGRAM, layout } from "../lib/brand-paths.ts";

const OUT = "public/brand";
mkdirSync(OUT, { recursive: true });

const INK = "#171717";
const IVORY = "#F4EFE5";
const GOLD = "#B79A63";

const glyphs = (paths: { d: string; x: number }[], sw: number, color: string, round = false) =>
  paths
    .map(
      (p) =>
        `<path d="${p.d}" transform="translate(${p.x} 0)" stroke="${color}" stroke-width="${sw}"${
          round ? ' stroke-linecap="round" stroke-linejoin="round"' : ""
        }/>`,
    )
    .join("");

const monogramBody = (color: string, sw = 2.6) =>
  `<circle cx="50" cy="50" r="47" stroke="${color}" stroke-width="1.4"/>` +
  `<circle cx="50" cy="50" r="43" stroke="${color}" stroke-width="0.6" opacity="0.7"/>` +
  `<path d="${MONOGRAM.strokes}" stroke="${color}" stroke-width="${sw}"/>` +
  `<path d="${MONOGRAM.diamonds}" fill="${color}" stroke="none"/>`;

const svg = (vb: string, body: string, label: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" role="img" aria-label="${label}"><title>${label}</title>${body}</svg>\n`;

function write(name: string, content: string) {
  writeFileSync(name, content);
  console.log("wrote", name);
}

for (const [suffix, color] of [
  ["ink", INK],
  ["ivory", IVORY],
  ["gold", GOLD],
] as const) {
  // C. シンボルマーク
  write(`${OUT}/hb-monogram-${suffix}.svg`, svg("0 0 100 100", monogramBody(color), "HAYASHI BURGER monogram"));

  // 英字ワードマーク
  const wm = layout("HAYASHI BURGER", LATIN, 24, 52);
  write(
    `${OUT}/hb-wordmark-${suffix}.svg`,
    svg(`-4 -4 ${wm.width + 8} 68`, glyphs(wm.paths, 3.4, color), "HAYASHI BURGER"),
  );

  // B. 日本語ロゴ
  const jp = layout("林ハンバーガー", KANA, 6);
  write(
    `${OUT}/hb-logo-ja-${suffix}.svg`,
    svg(`-4 -4 ${jp.width + 8} 68`, glyphs(jp.paths, 3.2, color, true), "林ハンバーガー"),
  );

  // A. 横長ロゴ（シンボル＋ワードマーク）
  const scale = 0.42;
  const w = 64 + 22 + wm.width * scale;
  const body =
    `<g transform="scale(0.64)">${monogramBody(color, 2.9 / 0.64 * 0.64)}</g>` +
    `<g transform="translate(86 ${32 - 30 * scale}) scale(${scale})">${glyphs(wm.paths, 3.6, color)}</g>`;
  write(`${OUT}/hb-logo-horizontal-${suffix}.svg`, svg(`0 0 ${w + 2} 64`, body, "HAYASHI BURGER"));

  // 縦組み（シンボル＋英字＋日本語）
  const sw = 360;
  const wmS = 300 / wm.width;
  const jpS = 170 / jp.width;
  const stacked =
    `<g transform="translate(${sw / 2 - 50} 0)">${monogramBody(color)}</g>` +
    `<g transform="translate(${(sw - 300) / 2} 132) scale(${wmS})">${glyphs(wm.paths, 3.4 / wmS * 0.42, color)}</g>` +
    `<g transform="translate(${(sw - 170) / 2} 176) scale(${jpS})" opacity="0.85">${glyphs(jp.paths, 3.2 / jpS * 0.42, color, true)}</g>`;
  write(`${OUT}/hb-logo-stacked-${suffix}.svg`, svg(`0 0 ${sw} 200`, stacked, "HAYASHI BURGER 林ハンバーガー"));
}

// D. ファビコン — 小サイズでも判別できるよう、リングを省き太めの HB を黒地に配置
const favBody =
  `<rect width="64" height="64" rx="14" fill="${INK}"/>` +
  `<g transform="translate(-16.7 -16) scale(0.95)"><path d="M33 31V69M33 50H51M51 31V69M51 31H59C64.6 31 67.5 34.4 67.5 39.8C67.5 45.4 64.6 49.4 59 49.4H51M51 49.4H60.5C66.6 49.4 69.6 53.4 69.6 59.2C69.6 65 66.6 69 60.5 69H51" stroke="${IVORY}" stroke-width="5.2"/></g>` +
  `<rect x="10" y="53" width="44" height="1.6" fill="${GOLD}"/>`;
const fav = svg("0 0 64 64", favBody, "HAYASHI BURGER");
write("app/icon.svg", fav);
write(`${OUT}/favicon.svg`, fav);

// SNS 用プロフィールアイコン（正方形・黒地）
write(
  `${OUT}/hb-social-avatar.svg`,
  svg("0 0 400 400", `<rect width="400" height="400" fill="${INK}"/><g transform="translate(80 80) scale(2.4)">${monogramBody(IVORY)}</g>`, "HAYASHI BURGER"),
);
