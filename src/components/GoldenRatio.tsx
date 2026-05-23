"use client";

import { useLang } from "./lang";

/* ------------------------------------------------------------------
   GoldenRatio — a hand-built SVG study of proportion.
   (a) a logarithmic golden spiral built from nested golden rectangles
   (b) a φ-proportioned classical temple facade
   No external libraries: every coordinate is computed from φ.
   ------------------------------------------------------------------ */

const PHI = 1.6180339887;

/* --- (a) build the nested golden rectangles + the quarter-arc spiral --- */
type Square = { x: number; y: number; size: number };
type Arc = { d: string };

/**
 * Subdivide a golden rectangle into a square + a smaller golden rectangle,
 * spiralling inward. Each square contributes a quarter-circle arc whose
 * union approximates the logarithmic spiral.
 */
function buildSpiral(x0: number, y0: number, w0: number, levels: number) {
  const squares: Square[] = [];
  const arcs: Arc[] = [];
  let x = x0;
  let y = y0;
  let w = w0;
  let h = w0 / PHI;
  // direction of removal rotates: 0=left,1=top,2=right,3=bottom
  for (let i = 0; i < levels; i++) {
    const s = Math.min(w, h);
    const dir = i % 4;
    let sx = x;
    let sy = y;
    // sweep flag fixed so the arcs chain into one continuous curve
    let arc = "";
    if (dir === 0) {
      // square on the left, arc from bottom-left to top-right of square
      sx = x;
      sy = y;
      arc = `M ${x} ${y + s} A ${s} ${s} 0 0 1 ${x + s} ${y}`;
      x += s;
      w -= s;
    } else if (dir === 1) {
      // square on the top
      sx = x;
      sy = y;
      arc = `M ${x} ${y} A ${s} ${s} 0 0 1 ${x + s} ${y + s}`;
      y += s;
      h -= s;
    } else if (dir === 2) {
      // square on the right
      sx = x + w - s;
      sy = y;
      arc = `M ${x + w} ${y} A ${s} ${s} 0 0 1 ${x + w - s} ${y + s}`;
      w -= s;
    } else {
      // square on the bottom
      sx = x;
      sy = y + h - s;
      arc = `M ${x + s} ${y + h} A ${s} ${s} 0 0 1 ${x} ${y + h - s}`;
      h -= s;
    }
    squares.push({ x: sx, y: sy, size: s });
    arcs.push({ d: arc });
  }
  return { squares, arcs };
}

export default function GoldenRatio() {
  const { lang } = useLang();
  const zh = lang === "zh";

  // spiral occupies a 360 × 222.5 (≈ φ) field inside a 400×280 viewBox
  const W = 356;
  const ox = 22;
  const oy = 30;
  const { squares, arcs } = buildSpiral(ox, oy, W, 7);
  const spiralPath = arcs.map((a) => a.d).join(" ");

  return (
    <section className="relic rounded-2xl px-5 py-7 md:px-8 md:py-10">
      <div className="mb-6 flex items-baseline gap-3">
        <span className="label-mono text-good-500/80">φ</span>
        <h3 className={`display text-2xl text-ink-50 md:text-3xl ${zh ? "zh" : ""}`}>
          {zh ? "比例的律法" : "The Law of Proportion"}
        </h3>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* ---------------- (a) GOLDEN SPIRAL ---------------- */}
        <figure className="rounded-xl border border-ink-100/10 bg-void-900/60 p-3 md:p-4">
          <svg viewBox="0 0 400 280" className="block w-full">
            <defs>
              <filter id="gr-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="gr-spiral" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5c451" />
                <stop offset="100%" stopColor="#ff6db0" />
              </linearGradient>
            </defs>

            {/* nested golden rectangles — faint scaffolding */}
            {squares.map((s, i) => (
              <rect
                key={i}
                x={s.x}
                y={s.y}
                width={s.size}
                height={s.size}
                fill="none"
                stroke="#a982ff"
                strokeWidth={0.7}
                opacity={0.18 + i * 0.04}
              />
            ))}
            {/* outer golden rectangle */}
            <rect
              x={ox}
              y={oy}
              width={W}
              height={W / PHI}
              fill="none"
              stroke="#6a97ff"
              strokeWidth={1}
              opacity={0.4}
            />

            {/* the logarithmic spiral */}
            <path
              d={spiralPath}
              fill="none"
              stroke="url(#gr-spiral)"
              strokeWidth={2}
              strokeLinecap="round"
              filter="url(#gr-glow)"
            />

            {/* ratio caption inside the figure */}
            <text x={ox} y={20} fontFamily="Space Mono" fontSize="10" fill="#f5c451" letterSpacing="1.5">
              a : b = (a+b) : a = φ
            </text>
            <text
              x={ox + W}
              y={oy + W / PHI + 22}
              textAnchor="end"
              fontFamily="Space Mono"
              fontSize="11"
              fill="#c9c2e4"
              letterSpacing="1.5"
            >
              φ = 1.6180339887…
            </text>
          </svg>
          <figcaption className={`label-mono mt-1 px-1 !text-[0.6rem] !tracking-[0.18em] text-ink-500 ${zh ? "zh" : ""}`}>
            {zh ? "黄金螺旋 · 自相似的生长" : "Golden spiral · self-similar growth"}
          </figcaption>
        </figure>

        {/* ---------------- (b) φ-PROPORTIONED FACADE ---------------- */}
        <figure className="rounded-xl border border-ink-100/10 bg-void-900/60 p-3 md:p-4">
          <svg viewBox="0 0 400 280" className="block w-full">
            <defs>
              <filter id="gr-glow2" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/*
              The whole facade spans width 220 (x 90→310).
              Body height = 220 / φ ≈ 136 (the column field, a golden rectangle).
              Pediment height = body / φ² gives the gable. Base sits below.
            */}
            {(() => {
              const fx = 92; // facade left
              const fw = 216; // facade width
              const colTop = 96; // top of column shafts / cornice
              const colH = Math.round(fw / PHI); // ≈ 133 — golden-rectangle body
              const baseY = colTop + colH; // ≈ 229
              const pedH = Math.round(fw / (PHI * PHI)); // ≈ 82 pediment height
              const apexY = colTop - pedH;
              const cornice = colTop;
              const cols = 4;
              const colW = 14;
              const inset = 18;
              const span = fw - inset * 2 - colW;
              const stroke = "#ffd97a";

              return (
                <g filter="url(#gr-glow2)">
                  {/* faint proportion guide-lines (dashed) */}
                  <g stroke="#6a97ff" strokeWidth={0.7} strokeDasharray="3 4" opacity={0.42} fill="none">
                    {/* golden-rectangle body outline */}
                    <rect x={fx} y={colTop} width={fw} height={colH} />
                    {/* the φ subdivision square inside the body */}
                    <line x1={fx + colH} y1={colTop} x2={fx + colH} y2={baseY} />
                    {/* pediment bounding box */}
                    <rect x={fx} y={apexY} width={fw} height={pedH} />
                  </g>

                  {/* pediment triangle */}
                  <path
                    d={`M ${fx - 6} ${cornice} L ${fx + fw / 2} ${apexY} L ${fx + fw + 6} ${cornice} Z`}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={1.6}
                    strokeLinejoin="round"
                  />
                  {/* entablature / cornice band */}
                  <rect x={fx - 6} y={cornice} width={fw + 12} height={9} fill="none" stroke={stroke} strokeWidth={1.4} />

                  {/* columns */}
                  {Array.from({ length: cols }).map((_, i) => {
                    const cx = fx + inset + (span / (cols - 1)) * i;
                    return (
                      <g key={i} stroke={stroke} strokeWidth={1.3} fill="none">
                        {/* capital */}
                        <rect x={cx - 2} y={cornice + 9} width={colW + 4} height={5} />
                        {/* shaft with subtle fluting */}
                        <rect x={cx} y={cornice + 14} width={colW} height={baseY - (cornice + 14) - 5} />
                        <line x1={cx + colW / 2} y1={cornice + 16} x2={cx + colW / 2} y2={baseY - 7} opacity={0.5} />
                        {/* base */}
                        <rect x={cx - 2} y={baseY - 5} width={colW + 4} height={5} />
                      </g>
                    );
                  })}

                  {/* stylobate / steps */}
                  <rect x={fx - 12} y={baseY} width={fw + 24} height={7} fill="none" stroke={stroke} strokeWidth={1.4} />
                  <rect x={fx - 20} y={baseY + 7} width={fw + 40} height={7} fill="none" stroke={stroke} strokeWidth={1.2} opacity={0.7} />

                  {/* mono proportion labels */}
                  <text
                    x={fx + fw + 16}
                    y={(colTop + baseY) / 2}
                    fontFamily="Space Mono"
                    fontSize="10"
                    fill="#ff9ccb"
                    letterSpacing="1.2"
                  >
                    1 : φ
                  </text>
                  <text
                    x={fx + fw / 2}
                    y={apexY - 6}
                    textAnchor="middle"
                    fontFamily="Space Mono"
                    fontSize="9.5"
                    fill="#c8d8ff"
                    letterSpacing="1.2"
                  >
                    1 : φ²
                  </text>
                </g>
              );
            })()}
          </svg>
          <figcaption className={`label-mono mt-1 px-1 !text-[0.6rem] !tracking-[0.18em] text-ink-500 ${zh ? "zh" : ""}`}>
            {zh ? "古典立面 · 比例的建筑" : "Classical facade · proportion built"}
          </figcaption>
        </figure>
      </div>

      {/* bilingual explanatory caption */}
      <p
        key={lang}
        className={`lang-fade mt-6 max-w-3xl text-sm leading-relaxed text-ink-300 ${zh ? "zh" : ""}`}
      >
        {zh
          ? "同一个比例 φ ≈ 1.618 反复出现：在鹦鹉螺的螺壳里、在帕特农神庙的立面上、在人体的肢节之间。当一个整体与其较大部分之比，恰等于较大部分与较小部分之比，眼睛便认出一种它无须计算便已知晓的秩序。或许，美正是「比例被感知到」的样子——是感知与那贯穿万物的深层和谐，短暂地押上了韵。"
          : "The same ratio, φ ≈ 1.618, recurs everywhere: in the chambered shell of a nautilus, in the facade of the Parthenon, in the proportions of the human body. When the whole stands to its greater part as that greater part stands to the lesser, the eye recognises an order it knew before it could count. Beauty may be nothing more — and nothing less — than proportion felt: perception briefly rhyming with the deep harmony that runs through things."}
      </p>
    </section>
  );
}
