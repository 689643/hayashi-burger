import { KANA, LATIN, MONOGRAM, layout } from "@/lib/brand-paths";

const a11y = (t?: string) =>
  t ? ({ role: "img", "aria-label": t } as const) : ({ "aria-hidden": true } as const);

type Common = { className?: string; title?: string; strokeWidth?: number };

/** C. シンボルマーク（HB モノグラム） */
export function Monogram({ className, title = "HAYASHI BURGER", strokeWidth = 2.6 }: Common) {
  return (
    <svg viewBox="0 0 100 100" className={className} {...a11y(title)} fill="none">
      <circle {...MONOGRAM.ringOuter} stroke="currentColor" strokeWidth={1.4} />
      <circle {...MONOGRAM.ringInner} stroke="currentColor" strokeWidth={0.6} opacity={0.7} />
      <path d={MONOGRAM.strokes} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="butt" strokeLinejoin="miter" />
      <path d={MONOGRAM.diamonds} fill="currentColor" />
    </svg>
  );
}

/** 英字ワードマーク（1行）— "HAYASHI BURGER" */
export function Wordmark({ className, title = "HAYASHI BURGER", strokeWidth = 3.4 }: Common) {
  const { paths, width } = layout("HAYASHI BURGER", LATIN, 24, 52);
  const pad = strokeWidth;
  return (
    <svg
      viewBox={`${-pad} ${-pad} ${width + pad * 2} ${60 + pad * 2}`}
      className={className}
      {...a11y(title)}
      fill="none"
    >
      {paths.map((p, i) => (
        <path key={i} d={p.d} transform={`translate(${p.x} 0)`} stroke="currentColor" strokeWidth={strokeWidth} />
      ))}
    </svg>
  );
}

/** A. 横長ロゴ（シンボル＋ワードマーク） */
export function LogoHorizontal({ className, title = "HAYASHI BURGER" }: Common) {
  const { paths, width } = layout("HAYASHI BURGER", LATIN, 24, 52);
  const scale = 0.42; // ワードマークの縮尺（キャップハイト ≒ 25）
  const markSize = 64;
  const gap = 22;
  const totalW = markSize + gap + width * scale;
  return (
    <svg viewBox={`0 0 ${totalW + 2} ${markSize}`} className={className} {...a11y(title)} fill="none">
      <g>
        <circle cx={32} cy={32} r={30} stroke="currentColor" strokeWidth={1.2} />
        <circle cx={32} cy={32} r={27.4} stroke="currentColor" strokeWidth={0.5} opacity={0.7} />
        <path d={MONOGRAM.strokes} transform="translate(0 0) scale(0.64)" stroke="currentColor" strokeWidth={2.9} />
      </g>
      <g transform={`translate(${markSize + gap} ${32 - 30 * scale}) scale(${scale})`}>
        {paths.map((p, i) => (
          <path key={i} d={p.d} transform={`translate(${p.x} 0)`} stroke="currentColor" strokeWidth={3.6} />
        ))}
      </g>
    </svg>
  );
}

/** B. 日本語ロゴ — 林ハンバーガー */
export function LogoJapanese({ className, title = "林ハンバーガー", strokeWidth = 3.2 }: Common) {
  const { paths, width } = layout("林ハンバーガー", KANA, 6);
  const pad = strokeWidth;
  return (
    <svg
      viewBox={`${-pad} ${-pad} ${width + pad * 2} ${60 + pad * 2}`}
      className={className}
      {...a11y(title)}
      fill="none"
    >
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          transform={`translate(${p.x} 0)`}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/** 縦組みロックアップ（シンボル＋英字＋日本語）— フッター・ブランド紹介用 */
export function LogoStacked({ className }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-5 ${className ?? ""}`} role="img" aria-label="HAYASHI BURGER 林ハンバーガー">
      <Monogram className="h-16 w-16" title="" />
      <Wordmark className="h-[14px] w-auto" title="" />
      <LogoJapanese className="h-[13px] w-auto opacity-80" title="" />
    </div>
  );
}
