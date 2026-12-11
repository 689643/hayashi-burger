import { ImageResponse } from "next/og";
import { LATIN, MONOGRAM, layout } from "@/lib/brand-paths";

export const dynamic = "force-static";

export const alt = "HAYASHI BURGER — THE ART OF BURGER.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OGP 画像 — ロゴのベクターデータから生成 */
export default function OgImage() {
  const wm = layout("HAYASHI BURGER", LATIN, 24, 52);
  const tag = layout("THE ART OF BURGER", LATIN, 30, 60);
  const wmScale = 640 / wm.width;
  const tagScale = 380 / tag.width;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#171717",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", inset: 28, border: "1px solid rgba(183,154,99,0.45)", display: "flex" }} />
        <svg width="150" height="150" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="47" stroke="#B79A63" strokeWidth="1.4" />
          <circle cx="50" cy="50" r="43" stroke="#B79A63" strokeWidth="0.6" opacity="0.7" />
          <path d={MONOGRAM.strokes} stroke="#B79A63" strokeWidth="2.6" />
          <path d={MONOGRAM.diamonds} fill="#B79A63" />
        </svg>
        <svg
          style={{ marginTop: 54 }}
          width={640}
          height={60 * wmScale + 8}
          viewBox={`-4 -4 ${wm.width + 8} 68`}
          fill="none"
        >
          {wm.paths.map((p, i) => (
            <path key={i} d={p.d} transform={`translate(${p.x} 0)`} stroke="#F4EFE5" strokeWidth="3.4" />
          ))}
        </svg>
        <div style={{ marginTop: 40, width: 60, height: 1, background: "#B79A63", display: "flex" }} />
        <svg style={{ marginTop: 40 }} width={380} height={60 * tagScale + 6} viewBox={`-4 -4 ${tag.width + 8} 68`} fill="none">
          {tag.paths.map((p, i) => (
            <path key={i} d={p.d} transform={`translate(${p.x} 0)`} stroke="#B79A63" strokeWidth="4.5" />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
