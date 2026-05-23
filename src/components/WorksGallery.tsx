"use client";

import { useState } from "react";
import { WORKS, Work } from "./content";
import { useLang } from "./lang";
import Glyph from "./Glyph";

const TRI = [
  { key: "truth" as const, color: "#6a97ff", label: { en: "Truth", zh: "真" } },
  { key: "good" as const, color: "#f5c451", label: { en: "Goodness", zh: "善" } },
  { key: "beauty" as const, color: "#ff6db0", label: { en: "Beauty", zh: "美" } },
];

/** Which transcendental does this work weigh toward most? */
function dominant(w: Work): { key: "truth" | "good" | "beauty"; color: string } {
  const scores: { key: "truth" | "good" | "beauty"; v: number; color: string }[] = [
    { key: "truth", v: w.truth, color: "#6a97ff" },
    { key: "good", v: w.good, color: "#f5c451" },
    { key: "beauty", v: w.beauty, color: "#ff6db0" },
  ];
  return scores.reduce((m, s) => (s.v > m.v ? s : m));
}

function Bar({
  label,
  value,
  color,
  isDominant,
  zh,
}: {
  label: { en: string; zh: string };
  value: number;
  color: string;
  isDominant: boolean;
  zh: string;
}) {
  const { lang } = useLang();
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="label-mono" style={{ color, letterSpacing: "0.16em", fontSize: "0.6rem" }}>
          <span className={zh}>
            {label.en}
            <span className="text-ink-500"> / </span>
            <span className="zh">{label.zh}</span>
          </span>
        </span>
        <span className="font-mono text-[0.6rem] text-ink-500" key={lang}>
          {value}
        </span>
      </div>
      <div className="h-[3px] w-full overflow-hidden rounded-full bg-ink-100/10">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${value}%`,
            background: color,
            boxShadow: isDominant ? `0 0 12px 1px ${color}, 0 0 3px ${color}` : "none",
          }}
        />
      </div>
    </div>
  );
}

function Card({ w }: { w: Work }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const zh = lang === "zh" ? "zh" : "";
  const dom = dominant(w);

  return (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      className="panel group flex w-full flex-col rounded-xl p-5 text-left"
    >
      <div className="flex items-start gap-4">
        <span
          className="shrink-0 transition-transform duration-500 group-hover:scale-105"
          style={{ filter: `drop-shadow(0 0 14px ${dom.color}55)` }}
        >
          <Glyph archetype={w.glyph} size={64} accent={dom.color} />
        </span>
        <div className="min-w-0 pt-0.5">
          <h3 className={`display text-xl leading-tight text-ink-50 ${zh}`}>
            <span key={lang} className="lang-fade">{w.name[lang]}</span>
          </h3>
          <p className={`mt-0.5 font-mono text-[0.66rem] uppercase tracking-wider text-ink-500 ${zh}`}>
            <span key={lang} className="lang-fade">{w.place[lang]}</span>
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        {TRI.map((t) => (
          <Bar
            key={t.key}
            label={t.label}
            value={w[t.key]}
            color={t.color}
            isDominant={t.key === dom.key}
            zh={zh}
          />
        ))}
      </div>

      <div
        className="grid transition-all duration-500 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", marginTop: open ? "1rem" : 0 }}
      >
        <div className="overflow-hidden">
          <div className="rule-tri mb-3 h-px w-full" />
          <p className={`text-sm leading-relaxed text-ink-300 ${zh}`}>
            <span key={lang} className="lang-fade">{w.note[lang]}</span>
          </p>
        </div>
      </div>

      <span className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-ink-500 transition-colors group-hover:text-aura-400">
        {open ? (lang === "zh" ? "收起" : "Close") : lang === "zh" ? "展开" : "Read"}
      </span>
    </button>
  );
}

export default function WorksGallery() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {WORKS.map((w) => (
        <Card key={w.key} w={w} />
      ))}
    </div>
  );
}
