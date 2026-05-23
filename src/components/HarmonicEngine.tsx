"use client";

import { useMemo, useRef, useState } from "react";
import { INTERVALS, BASE_FREQ } from "./content";
import { useLang } from "./lang";

/**
 * Music geometry engine. Every consonant interval is a simple whole-number
 * frequency ratio — and that ratio, drawn as a Lissajous figure, becomes a
 * closed, elegant curve. Dissonance is the same idea tangled. Hear it and
 * see it: beauty as arithmetic you can listen to.
 */
export default function HarmonicEngine() {
  const { lang } = useLang();
  const [sel, setSel] = useState(2); // perfect fifth
  const iv = INTERVALS[sel];
  const acx = useRef<AudioContext | null>(null);

  // Lissajous path from the ratio
  const path = useMemo(() => {
    const [num, den] = iv.ratio;
    const a = den, b = num; // x freq : y freq
    const N = 1400;
    const amp = 82, cx = 100, cy = 100;
    let d = "";
    for (let i = 0; i <= N; i++) {
      const th = (i / N) * Math.PI * 2;
      const x = cx + Math.sin(a * th + Math.PI / 2) * amp;
      const y = cy + Math.sin(b * th) * amp;
      d += (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2) + " ";
    }
    return d;
  }, [iv]);

  const f2 = (BASE_FREQ * iv.ratio[0]) / iv.ratio[1];
  const conColor = iv.consonance > 70 ? "#6a97ff" : iv.consonance > 40 ? "#f5c451" : "#ff6db0";

  const play = () => {
    if (!acx.current) acx.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const ac = acx.current;
    const now = ac.currentTime;
    const master = ac.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.18, now + 0.04);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
    master.connect(ac.destination);
    [BASE_FREQ, f2].forEach((f) => {
      const o = ac.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      o.connect(master);
      o.start(now);
      o.stop(now + 2);
    });
  };

  return (
    <div className="rounded-xl border border-ink-100/10 bg-void-900/70 p-4 md:p-6">
      {/* interval chips */}
      <div className="mb-5 flex flex-wrap gap-2">
        {INTERVALS.map((it, i) => (
          <button
            key={i}
            onClick={() => setSel(i)}
            className={`rounded-full border px-3 py-1 font-mono text-[0.68rem] transition ${i === sel ? "border-transparent text-void-950" : "border-ink-100/15 text-ink-300 hover:text-ink-50"}`}
            style={i === sel ? { background: it.consonance > 70 ? "#6a97ff" : it.consonance > 40 ? "#f5c451" : "#ff6db0" } : undefined}
          >
            <span className={lang === "zh" ? "zh" : ""}>{it.name[lang]}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[300px_1fr]">
        {/* Lissajous */}
        <div className="relative mx-auto w-full max-w-[300px]">
          <svg viewBox="0 0 200 200" className="block w-full">
            <defs>
              <filter id="liss-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="1.6" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <rect x="6" y="6" width="188" height="188" rx="10" fill="#0a0816" stroke="#181232" />
            <path key={sel} d={path} fill="none" stroke={conColor} strokeWidth="1.1" opacity="0.92" filter="url(#liss-glow)" />
          </svg>
          <div className="mt-2 text-center font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink-500">
            {lang === "zh" ? "李萨如图形 · 比例之形" : "Lissajous figure · the shape of a ratio"}
          </div>
        </div>

        {/* readout */}
        <div>
          <div className="flex items-baseline gap-4">
            <span className="display text-3xl text-ink-50" key={sel + lang}>
              <span className={lang === "zh" ? "zh" : ""}>{iv.name[lang]}</span>
            </span>
            <span className="display text-4xl" style={{ color: conColor }}>{iv.ratio[0]} : {iv.ratio[1]}</span>
          </div>
          <div className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-ink-500">
            {iv.cents} {lang === "zh" ? "音分" : "cents"} · {BASE_FREQ.toFixed(0)} Hz → {f2.toFixed(1)} Hz
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink-500">
              <span>{lang === "zh" ? "协和度" : "Consonance"}</span><span style={{ color: conColor }}>{iv.consonance}</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-void-700">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${iv.consonance}%`, background: conColor, boxShadow: `0 0 12px ${conColor}` }} />
            </div>
          </div>

          <p key={"n" + sel + lang} className={`lang-fade mt-4 font-serif text-[0.95rem] leading-relaxed text-ink-200 ${lang === "zh" ? "zh" : ""}`}>{iv.note[lang]}</p>

          <button
            onClick={play}
            className="mt-5 inline-flex items-center gap-2 rounded-md border border-truth-500/40 bg-truth-500/10 px-4 py-2 text-sm text-truth-300 transition hover:bg-truth-500/20"
          >
            <span>▶</span><span className={lang === "zh" ? "zh" : ""}>{lang === "zh" ? "聆听此音程" : "Hear the interval"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
