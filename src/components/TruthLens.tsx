"use client";

import { useState } from "react";
import { TRUTH_MODES, ACCENT } from "./content";
import { useLang } from "./lang";

/**
 * A map of the ways of knowing. Each mode of truth is plotted by how much
 * CERTAINTY it can offer (vertical) against how much of REALITY it can REACH
 * (horizontal). No single instrument reaches the top-right corner — total
 * certainty about everything. Each trades one for the other.
 */
export default function TruthLens() {
  const { lang } = useLang();
  const [sel, setSel] = useState(TRUTH_MODES[1].key);
  const m = TRUTH_MODES.find((x) => x.key === sel)!;

  const X0 = 84, X1 = 690, Y0 = 70, Y1 = 384;
  const px = (reach: number) => X0 + (reach / 100) * (X1 - X0);
  const py = (cert: number) => Y1 - (cert / 100) * (Y1 - Y0);

  return (
    <div className="rounded-xl border border-ink-100/10 bg-void-900/70 p-4 md:p-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        <svg viewBox="0 0 730 430" className="block w-full">
          <defs>
            <filter id="lens-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* grid */}
          {[0, 25, 50, 75, 100].map((g) => (
            <g key={g}>
              <line x1={px(g)} y1={Y0} x2={px(g)} y2={Y1} stroke="#181232" strokeWidth="0.8" />
              <line x1={X0} y1={py(g)} x2={X1} y2={py(g)} stroke="#181232" strokeWidth="0.8" />
            </g>
          ))}
          {/* axes */}
          <line x1={X0} y1={Y1} x2={X1} y2={Y1} stroke="#2f2460" strokeWidth="1.4" />
          <line x1={X0} y1={Y0} x2={X0} y2={Y1} stroke="#2f2460" strokeWidth="1.4" />
          <text x={(X0 + X1) / 2} y={Y1 + 32} textAnchor="middle" fontFamily="Space Mono" fontSize="11" fill="#8d86ab" letterSpacing="2">
            <tspan className={lang === "zh" ? "zh" : ""}>{lang === "zh" ? "触及实在的广度 →" : "REACH INTO REALITY →"}</tspan>
          </text>
          <text x={X0 - 16} y={(Y0 + Y1) / 2} textAnchor="middle" fontFamily="Space Mono" fontSize="11" fill="#8d86ab" letterSpacing="2" transform={`rotate(-90 ${X0 - 46} ${(Y0 + Y1) / 2})`}>
            <tspan className={lang === "zh" ? "zh" : ""}>{lang === "zh" ? "可达的确定性 →" : "CERTAINTY →"}</tspan>
          </text>

          {/* the unreachable corner */}
          <text x={X1 - 6} y={Y0 - 8} textAnchor="end" fontFamily="Space Mono" fontSize="9" fill="#3f74e6" opacity="0.7">
            <tspan className={lang === "zh" ? "zh" : ""}>{lang === "zh" ? "无人抵达的角落：对万物的全然确定" : "the empty corner: total certainty about everything"}</tspan>
          </text>

          {TRUTH_MODES.map((mode) => {
            const on = mode.key === sel;
            const c = ACCENT[mode.k];
            return (
              <g key={mode.key} onMouseEnter={() => setSel(mode.key)} onClick={() => setSel(mode.key)} style={{ cursor: "pointer" }}>
                <circle cx={px(mode.reach)} cy={py(mode.certainty)} r={on ? 26 : 16} fill={c} opacity={on ? 0.16 : 0.08} />
                <circle cx={px(mode.reach)} cy={py(mode.certainty)} r={on ? 8 : 5.5} fill={c} filter={on ? "url(#lens-glow)" : undefined} className={on ? "" : "pulse"} />
                <text x={px(mode.reach)} y={py(mode.certainty) - (on ? 18 : 14)} textAnchor="middle" fontFamily="Cormorant Garamond" fontWeight="600" fontSize={on ? 16 : 13} fill="#f7f4ff" opacity={on ? 1 : 0.7}>
                  <tspan className={lang === "zh" ? "zh" : ""}>{mode.name[lang]}</tspan>
                </text>
              </g>
            );
          })}
        </svg>

        <div className="self-center">
          <div className="label-mono" style={{ color: ACCENT[m.k] }}>{lang === "zh" ? "一种求知之道" : "A way of knowing"}</div>
          <div key={sel + lang} className={`display lang-fade mt-2 text-3xl text-ink-50 ${lang === "zh" ? "zh" : ""}`}>{m.name[lang]}</div>
          <p key={"b" + sel + lang} className={`lang-fade mt-4 font-serif text-[0.95rem] leading-relaxed text-ink-200 ${lang === "zh" ? "zh" : ""}`}>{m.basis[lang]}</p>
          <div className="mt-6 space-y-2.5">
            <Meter label={lang === "zh" ? "确定性" : "Certainty"} val={m.certainty} color={ACCENT[m.k]} />
            <Meter label={lang === "zh" ? "触及广度" : "Reach"} val={m.reach} color={ACCENT[m.k]} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Meter({ label, val, color }: { label: string; val: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink-500">
        <span>{label}</span>
        <span style={{ color }}>{val}</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-void-700">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${val}%`, background: color, boxShadow: `0 0 12px ${color}` }} />
      </div>
    </div>
  );
}
