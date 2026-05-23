"use client";

import { useState } from "react";
import { DILEMMAS, FRAMEWORKS, ACCENT } from "./content";
import { useLang } from "./lang";

/**
 * Ethical decision simulation. Pick a dilemma, take a stand, and watch seven
 * moral traditions deliberate — each reaching its own verdict from its own
 * foundation. The point is not that one is right, but that good-faith systems
 * genuinely disagree, and that you can locate yourself among them.
 */
export default function MoralSimulator() {
  const { lang } = useLang();
  const [di, setDi] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  const d = DILEMMAS[di];

  const counts = d.options.map((o) => ({
    key: o.key,
    label: o.label,
    n: FRAMEWORKS.filter((f) => d.verdicts[f.key]?.choice === o.key).length,
  }));

  return (
    <div className="rounded-xl border border-ink-100/10 bg-void-900/70 p-4 md:p-7">
      {/* dilemma tabs */}
      <div className="mb-5 flex flex-wrap gap-2">
        {DILEMMAS.map((dl, i) => (
          <button
            key={dl.key}
            onClick={() => { setDi(i); setChoice(null); }}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.7rem] transition ${i === di ? "border-good-500/60 bg-good-500/15 text-good-400" : "border-ink-100/15 text-ink-300 hover:text-ink-50"}`}
          >
            <span className={lang === "zh" ? "zh" : ""}>{dl.title[lang]}</span>
          </button>
        ))}
      </div>

      {/* scene */}
      <div className="relic rounded-lg p-5 md:p-6">
        <div className="label-mono text-good-400">{lang === "zh" ? "处境" : "The dilemma"}</div>
        <p key={d.key + lang} className={`lang-fade mt-3 font-serif text-lg leading-relaxed text-ink-50 md:text-xl ${lang === "zh" ? "zh" : ""}`}>{d.scene[lang]}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {d.options.map((o) => (
            <button
              key={o.key}
              onClick={() => setChoice(o.key)}
              className={`rounded-md border px-4 py-2 text-sm transition ${choice === o.key ? "border-transparent bg-good-500 text-void-950" : "border-ink-100/25 text-ink-200 hover:border-good-500/50 hover:text-ink-50"}`}
            >
              <span className={lang === "zh" ? "zh" : ""}>{o.label[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* verdict split */}
      <div className="mt-6">
        <div className="label-mono">{lang === "zh" ? "七种传统如何裁断" : "How seven traditions rule"}</div>
        <div className="mt-3 flex h-3 overflow-hidden rounded-full border border-ink-100/10">
          {counts.map((c, i) => (
            <div key={c.key} className="h-full transition-all duration-500" style={{ width: `${(c.n / FRAMEWORKS.length) * 100}%`, background: i === 0 ? "#6a97ff" : "#ff6db0" }} title={c.label[lang]} />
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[0.62rem] text-ink-500">
          {counts.map((c, i) => (
            <span key={c.key} className={lang === "zh" ? "zh" : ""} style={{ color: i === 0 ? "#9cb8ff" : "#ff9ccb" }}>
              {c.label[lang]} · {c.n}/{FRAMEWORKS.length}
            </span>
          ))}
        </div>
        {choice && (
          <p key={"v" + choice + lang} className={`lang-fade mt-3 text-sm text-ink-300 ${lang === "zh" ? "zh" : ""}`}>
            {(() => {
              const agree = FRAMEWORKS.filter((f) => d.verdicts[f.key]?.choice === choice).length;
              if (lang === "zh") return `你的选择与七种传统中的 ${agree} 种一致。分歧并非缺陷——它标记出价值真正的断层线。`;
              return `Your choice aligns with ${agree} of the seven traditions. The disagreement is not a flaw — it marks where values genuinely fracture.`;
            })()}
          </p>
        )}
      </div>

      {/* framework cards */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FRAMEWORKS.map((f) => {
          const v = d.verdicts[f.key];
          if (!v) return null;
          const opt = d.options.find((o) => o.key === v.choice)!;
          const agreesWithYou = choice !== null && v.choice === choice;
          const c = ACCENT[f.k];
          return (
            <div
              key={f.key}
              className="panel rounded-lg p-4"
              style={agreesWithYou ? { borderColor: "rgba(245,196,81,0.5)", boxShadow: "0 0 28px -12px rgba(245,196,81,0.6)" } : undefined}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className={`display text-lg ${lang === "zh" ? "zh" : ""}`} style={{ color: c }}>{f.name[lang]}</span>
                <span className="font-mono text-[0.55rem] uppercase tracking-wider text-ink-500">{choice && (agreesWithYou ? (lang === "zh" ? "与你一致" : "with you") : (lang === "zh" ? "相异" : "differs"))}</span>
              </div>
              <div className={`mt-0.5 font-mono text-[0.6rem] text-ink-500 ${lang === "zh" ? "zh" : ""}`}>{f.school[lang]}</div>
              <div className="mt-2.5 inline-flex items-center gap-2 rounded border border-ink-100/10 bg-void-800 px-2 py-1">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: v.choice === d.options[0].key ? "#6a97ff" : "#ff6db0" }} />
                <span className={`text-xs text-ink-200 ${lang === "zh" ? "zh" : ""}`}>{opt.label[lang]}</span>
              </div>
              <p key={f.key + lang} className={`lang-fade mt-2.5 text-[0.82rem] leading-relaxed text-ink-300 ${lang === "zh" ? "zh" : ""}`}>{v.reason[lang]}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
