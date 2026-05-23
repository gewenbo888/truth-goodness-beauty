"use client";

import { useState } from "react";
import { VALUE_DIMS, VALUE_SYSTEMS, SCENARIOS, ACCENT } from "./content";
import { useLang } from "./lang";

/**
 * The future civilization engine. Set the seven value-weights and the engine
 * computes a Civilizational Value Strength, then resolves a possible future.
 * Load a historical value-system as a preset and watch where its profile lands.
 */
const KEYS = VALUE_DIMS.map((d) => d.key);

export default function FutureSim() {
  const { lang } = useLang();
  const [w, setW] = useState<Record<string, number>>(() => {
    const o: Record<string, number> = {};
    KEYS.forEach((k) => (o[k] = 70));
    return o;
  });

  const cvs = Math.round(KEYS.reduce((a, k) => a + w[k], 0) / KEYS.length);
  const scenario = [...SCENARIOS].reverse().find((s) => cvs >= s.min) ?? SCENARIOS[0];
  const accent = ACCENT[scenario.k];

  const loadPreset = (key: string) => {
    const vs = VALUE_SYSTEMS.find((v) => v.key === key)!;
    const o: Record<string, number> = {};
    KEYS.forEach((k) => (o[k] = (vs as unknown as Record<string, number>)[k]));
    setW(o);
  };

  // live mini-radar
  const cx = 130, cy = 130, R = 96, n = KEYS.length;
  const pt = (i: number, v: number) => {
    const ang = (i / n) * Math.PI * 2 - Math.PI / 2;
    const r = (v / 100) * R;
    return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r];
  };
  const poly = KEYS.map((k, i) => pt(i, w[k]).join(",")).join(" ");

  return (
    <div className="rounded-xl border border-ink-100/10 bg-void-900/70 p-5 md:p-7">
      {/* presets */}
      <div className="mb-5">
        <div className="label-mono">{lang === "zh" ? "载入一个价值系统" : "Load a value-system"}</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {VALUE_SYSTEMS.map((vs) => (
            <button key={vs.key} onClick={() => loadPreset(vs.key)} className="rounded-full border border-ink-100/15 px-2.5 py-1 font-mono text-[0.62rem] text-ink-300 transition hover:border-aura-500/50 hover:text-ink-50">
              <span className={lang === "zh" ? "zh" : ""}>{vs.name[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px]">
        {/* sliders */}
        <div className="space-y-3.5">
          {VALUE_DIMS.map((d) => (
            <div key={d.key}>
              <div className="flex items-center justify-between">
                <span className={`text-sm text-ink-200 ${lang === "zh" ? "zh" : ""}`}>{d.label[lang]}</span>
                <span className="font-mono text-xs text-ink-500">{w[d.key]}</span>
              </div>
              <input
                type="range" min={0} max={100} value={w[d.key]}
                onChange={(e) => setW((p) => ({ ...p, [d.key]: Number(e.target.value) }))}
                className="mt-1 w-full"
                style={{ accentColor: accent }}
              />
            </div>
          ))}
        </div>

        {/* outcome */}
        <div className="flex flex-col items-center justify-center text-center">
          <svg viewBox="0 0 260 260" className="w-full max-w-[260px]">
            {[0.33, 0.66, 1].map((f, i) => (
              <polygon key={i} points={KEYS.map((_, j) => { const ang = (j / n) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(ang) * R * f, cy + Math.sin(ang) * R * f].join(","); }).join(" ")} fill="none" stroke="#181232" strokeWidth="0.8" />
            ))}
            {KEYS.map((_, i) => { const ang = (i / n) * Math.PI * 2 - Math.PI / 2; return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(ang) * R} y2={cy + Math.sin(ang) * R} stroke="#141029" strokeWidth="0.7" />; })}
            <polygon points={poly} fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="2" className="transition-all duration-300" />
            <circle cx={cx} cy={cy} r="3" fill={accent} />
          </svg>

          <div className="-mt-2 display text-7xl" style={{ color: accent, textShadow: `0 0 36px ${accent}88` }}>{cvs}</div>
          <div className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink-500">{lang === "zh" ? "文明价值强度" : "Civilizational value strength"}</div>

          <div key={scenario.key + lang} className={`lang-fade mt-4 display text-2xl ${lang === "zh" ? "zh" : ""}`} style={{ color: accent }}>{scenario.name[lang]}</div>
          <p key={"d" + scenario.key + lang} className={`lang-fade mt-2 max-w-xs font-serif text-sm leading-relaxed text-ink-300 ${lang === "zh" ? "zh" : ""}`}>{scenario.desc[lang]}</p>
        </div>
      </div>
    </div>
  );
}
