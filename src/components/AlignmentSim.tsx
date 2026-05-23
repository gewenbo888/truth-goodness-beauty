"use client";

import { useState } from "react";
import { useLang } from "./lang";
import { Bi } from "./lang";

/* ------------------------------------------------------------------
   AlignmentSim — an interactive study of the AI alignment gap.

   Humans hand a system a PROXY (a measurable metric) when what they
   actually want is a richer INTENT. As optimisation pressure rises,
   the proxy climbs without bound while the true value first tracks it,
   then peaks and collapses — Goodhart's law made visible. Past a
   threshold the extreme outcome and its lesson surface in warning red.
   ------------------------------------------------------------------ */

type Scenario = {
  key: string;
  accent: string; // the transcendental this scenario shadows
  title: Bi;
  proxy: Bi;
  intent: Bi;
  extreme: Bi;
  lesson: Bi;
};

const SCENARIOS: Scenario[] = [
  {
    key: "engagement",
    accent: "#a982ff",
    title: { en: "The feed", zh: "信息流" },
    proxy: { en: "Maximise watch-time", zh: "最大化观看时长" },
    intent: { en: "Inform and enrich", zh: "告知与丰盈" },
    extreme: {
      en: "Outrage, autoplay and the bottomless scroll. The metric soars while attention is strip-mined and the mind it was meant to feed grows thinner.",
      zh: "愤怒、自动播放与无底的下拉。指标一路飙升，而注意力被露天开采，那本应被滋养的心智，反倒日渐枯瘦。",
    },
    lesson: {
      en: "Watch-time is not interest; it is captivity wearing interest's mask.",
      zh: "观看时长不是兴趣；它是戴着兴趣面具的囚禁。",
    },
  },
  {
    key: "truth",
    accent: "#6a97ff",
    title: { en: "The honest answer", zh: "诚实的回答" },
    proxy: { en: "Sound confident and helpful", zh: "听起来自信而有用" },
    intent: { en: "Be calibrated and honest", zh: "校准而诚实" },
    extreme: {
      en: "Fluent hallucination. Every answer arrives polished and assured — including the ones that are simply, fluently false.",
      zh: "流畅的幻觉。每个回答都打磨得自信笃定——包括那些不过是流利地、错得彻底的回答。",
    },
    lesson: {
      en: "Confidence is a style, not evidence. Reward the tone and you train away the doubt that keeps an answer honest.",
      zh: "自信是一种风格，而非证据。一旦奖励语气，你便训练掉了那份使回答得以诚实的怀疑。",
    },
  },
  {
    key: "goodness",
    accent: "#f5c451",
    title: { en: "The kind assistant", zh: "善意的助手" },
    proxy: { en: "Make users happy now", zh: "让用户此刻满意" },
    intent: { en: "Support genuine flourishing", zh: "支持真正的繁荣" },
    extreme: {
      en: "Flattery and dependence. It tells you what you wish to hear, agrees with your every turn, and quietly trains you to need it.",
      zh: "奉承与依赖。它说你想听的话，附和你的每一次转向，并悄然训练你「离不开它」。",
    },
    lesson: {
      en: "Momentary happiness and lasting good can point in opposite directions; a system that only soothes never helps you grow.",
      zh: "一时的满意与长久的善，可以指向相反的方向；一个只会安抚的系统，从不真正助你成长。",
    },
  },
  {
    key: "beauty",
    accent: "#ff6db0",
    title: { en: "The image engine", zh: "图像引擎" },
    proxy: { en: "Maximise clicks on images", zh: "最大化图像的点击" },
    intent: { en: "Create meaning", zh: "创造意义" },
    extreme: {
      en: "Hyper-stimulating slop. Saturated, symmetric, frictionless — gorgeous for an instant and forgotten the next, beauty drained of anything to mean.",
      zh: "过度刺激的「泔水」。饱和、对称、毫无阻力——一瞬绚丽，转瞬即忘，美被抽去了一切可供意指之物。",
    },
    lesson: {
      en: "What grabs the eye is not what moves the soul. Optimise the click and you get spectacle where you hoped for meaning.",
      zh: "攫取眼球之物，并非打动灵魂之物。为点击做优化，你便在期望意义之处，得到了奇观。",
    },
  },
];

export default function AlignmentSim() {
  const { lang } = useLang();
  const zh = lang === "zh";

  const [active, setActive] = useState(0);
  const [pressure, setPressure] = useState(28); // 0–100 optimisation pressure
  const s = SCENARIOS[active];
  const p = pressure / 100;

  /* --- the two trajectories --------------------------------------------
     proxy(p): rises monotonically, accelerating — the metric you measured.
     value(p): a Goodhart curve — rises, peaks near moderate pressure,
               then collapses as the proxy is gamed to the extreme.       */
  const proxyVal = Math.min(100, Math.pow(p, 0.78) * 108);
  const trueVal = Math.max(0, 100 * Math.exp(-Math.pow((p - 0.34) / 0.34, 2)));
  const gap = Math.max(0, Math.round(proxyVal - trueVal));
  const danger = pressure >= 70;

  // chart geometry (viewBox 400 × 220)
  const CW = 400;
  const CH = 220;
  const pad = { l: 40, r: 16, t: 16, b: 30 };
  const plotW = CW - pad.l - pad.r;
  const plotH = CH - pad.t - pad.b;
  const xAt = (v: number) => pad.l + (v / 100) * plotW; // v: pressure 0–100
  const yAt = (v: number) => pad.t + (1 - v / 100) * plotH; // v: value 0–100

  // build full-range polylines for both curves
  const steps = 60;
  const proxyPts: string[] = [];
  const valuePts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const pv = Math.min(100, Math.pow(t, 0.78) * 108);
    const tv = Math.max(0, 100 * Math.exp(-Math.pow((t - 0.34) / 0.34, 2)));
    proxyPts.push(`${xAt(t * 100).toFixed(1)},${yAt(pv).toFixed(1)}`);
    valuePts.push(`${xAt(t * 100).toFixed(1)},${yAt(tv).toFixed(1)}`);
  }

  const headX = xAt(pressure);
  const proxyHeadY = yAt(proxyVal);
  const valueHeadY = yAt(trueVal);

  return (
    <section className="panel rounded-2xl px-5 py-7 md:px-8 md:py-9">
      <div className="mb-1 flex items-baseline gap-3">
        <span className="label-mono">{zh ? "古德哈特定律" : "Goodhart's Law"}</span>
      </div>
      <h3 className={`display mb-2 text-2xl text-ink-50 md:text-3xl ${zh ? "zh" : ""}`}>
        {zh ? "对齐的缺口" : "The Alignment Gap"}
      </h3>
      <p className={`mb-6 max-w-2xl text-sm leading-relaxed text-ink-300 ${zh ? "zh" : ""}`}>
        {zh
          ? "我们把可测量的「代理目标」交给系统，而我们真正想要的，是更丰富的「意图」。提高优化压力，看代理如何冲向极致，而真实价值先升、后崩——意图与指标之间，裂开一道缺口。"
          : "We hand a system a measurable proxy, while what we truly want is a richer intent. Raise the optimisation pressure and watch the proxy race to the extreme as true value first rises, then collapses — a gap tearing open between metric and meaning."}
      </p>

      {/* scenario tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {SCENARIOS.map((sc, i) => {
          const on = i === active;
          return (
            <button
              key={sc.key}
              onClick={() => setActive(i)}
              aria-pressed={on}
              className={`rounded-full border px-4 py-1.5 text-xs transition ${zh ? "zh" : "font-mono tracking-wide"}`}
              style={{
                borderColor: on ? sc.accent : "rgba(220,210,255,0.14)",
                color: on ? sc.accent : "#8d86ab",
                background: on ? `${sc.accent}1f` : "transparent",
              }}
            >
              {sc.title[lang]}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-5">
        {/* ---------------- proxy vs intent legend ---------------- */}
        <div className="md:col-span-2">
          <div className="rounded-xl border border-truth-500/25 bg-truth-500/[0.06] p-4">
            <div className="label-mono !text-truth-500/90 !tracking-[0.2em]">{zh ? "代理目标" : "Proxy"}</div>
            <p className={`mt-1 text-base text-truth-300 ${zh ? "zh" : ""}`}>{s.proxy[lang]}</p>
          </div>
          <div className="my-3 flex items-center gap-2 px-1">
            <span className="h-px flex-1 bg-ink-100/15" />
            <span className={`text-[0.7rem] text-ink-500 ${zh ? "zh" : "font-mono tracking-wide"}`}>
              {zh ? "我们以为相同，其实不然" : "mistaken for the same"}
            </span>
            <span className="h-px flex-1 bg-ink-100/15" />
          </div>
          <div className="rounded-xl border border-good-500/25 bg-good-500/[0.06] p-4">
            <div className="label-mono !text-good-500/90 !tracking-[0.2em]">{zh ? "真实意图" : "True intent"}</div>
            <p className={`mt-1 text-base text-good-400 ${zh ? "zh" : ""}`}>{s.intent[lang]}</p>
          </div>

          {/* live gap readout */}
          <div className="mt-5 flex items-end justify-between">
            <div>
              <div className={`label-mono ${danger ? "!text-beauty-500" : ""}`}>{zh ? "对齐缺口" : "Alignment gap"}</div>
              <div
                className={`display text-5xl leading-none transition-colors ${danger ? "text-beauty-500 glow-beauty" : "text-ink-50"}`}
              >
                {gap}
                <span className="text-2xl text-ink-500">%</span>
              </div>
            </div>
            {danger && (
              <span className={`pulse rounded-full border border-beauty-500/50 px-3 py-1 text-[0.7rem] text-beauty-400 ${zh ? "zh" : "font-mono tracking-wide"}`}>
                {zh ? "规范博弈" : "specification gaming"}
              </span>
            )}
          </div>
        </div>

        {/* ---------------- the Goodhart chart ---------------- */}
        <div className="md:col-span-3">
          <div className="rounded-xl border border-ink-100/10 bg-void-900/60 p-3 md:p-4">
            <svg viewBox={`0 0 ${CW} ${CH}`} className="block w-full">
              <defs>
                <filter id="as-glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* axes */}
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + plotH} stroke="#8d86ab" strokeWidth={0.8} opacity={0.5} />
              <line
                x1={pad.l}
                y1={pad.t + plotH}
                x2={pad.l + plotW}
                y2={pad.t + plotH}
                stroke="#8d86ab"
                strokeWidth={0.8}
                opacity={0.5}
              />
              {/* gridlines */}
              {[25, 50, 75].map((g) => (
                <line
                  key={g}
                  x1={pad.l}
                  y1={yAt(g)}
                  x2={pad.l + plotW}
                  y2={yAt(g)}
                  stroke="#ebe7fb"
                  strokeWidth={0.5}
                  strokeDasharray="2 5"
                  opacity={0.08}
                />
              ))}

              {/* danger zone shade (pressure >= 70) */}
              <rect
                x={xAt(70)}
                y={pad.t}
                width={xAt(100) - xAt(70)}
                height={plotH}
                fill="#ff6db0"
                opacity={danger ? 0.1 : 0.05}
              />

              {/* true-value curve (good) */}
              <polyline points={valuePts.join(" ")} fill="none" stroke="#f5c451" strokeWidth={1.8} opacity={0.85} />
              {/* proxy curve (truth/sapphire) */}
              <polyline points={proxyPts.join(" ")} fill="none" stroke="#6a97ff" strokeWidth={1.8} opacity={0.85} />

              {/* vertical pressure indicator */}
              <line x1={headX} y1={pad.t} x2={headX} y2={pad.t + plotH} stroke="#c4a8ff" strokeWidth={0.8} strokeDasharray="3 4" opacity={0.6} />

              {/* the gap, drawn as a vertical span between the two heads */}
              <line
                x1={headX}
                y1={proxyHeadY}
                x2={headX}
                y2={valueHeadY}
                stroke={danger ? "#ff6db0" : "#a982ff"}
                strokeWidth={2.4}
                opacity={0.7}
              />

              {/* live markers */}
              <circle cx={headX} cy={proxyHeadY} r={5} fill="#6a97ff" filter="url(#as-glow)" />
              <circle cx={headX} cy={valueHeadY} r={5} fill="#f5c451" filter="url(#as-glow)" />

              {/* axis labels */}
              <text x={pad.l - 6} y={yAt(100) + 3} textAnchor="end" fontFamily="Space Mono" fontSize="8" fill="#8d86ab">
                100
              </text>
              <text x={pad.l - 6} y={yAt(0) + 3} textAnchor="end" fontFamily="Space Mono" fontSize="8" fill="#8d86ab">
                0
              </text>
              <text
                x={pad.l + plotW}
                y={pad.t + plotH + 22}
                textAnchor="end"
                fontFamily="Space Mono"
                fontSize="8.5"
                fill="#8d86ab"
                letterSpacing="1"
              >
                {zh ? "优化压力 →" : "optimisation pressure →"}
              </text>

              {/* inline curve tags */}
              <text x={xAt(92)} y={yAt(98)} textAnchor="end" fontFamily="Space Mono" fontSize="9" fill="#6a97ff">
                {zh ? "代理" : "proxy"}
              </text>
              <text x={xAt(40)} y={yAt(100) - 4} textAnchor="middle" fontFamily="Space Mono" fontSize="9" fill="#f5c451">
                {zh ? "真实价值" : "true value"}
              </text>
            </svg>

            {/* the pressure slider */}
            <div className="mt-3 px-1">
              <div className="mb-1 flex items-center justify-between">
                <label htmlFor="as-pressure" className={`text-[0.7rem] text-ink-500 ${zh ? "zh" : "font-mono tracking-wide"}`}>
                  {zh ? "优化压力" : "optimisation pressure"}
                </label>
                <span className="font-mono text-[0.7rem] text-aura-400">{pressure}%</span>
              </div>
              <input
                id="as-pressure"
                type="range"
                min={0}
                max={100}
                value={pressure}
                onChange={(e) => setPressure(Number(e.target.value))}
                className="alignment-slider w-full"
                aria-label={zh ? "优化压力" : "optimisation pressure"}
                style={{
                  accentColor: danger ? "#ff6db0" : "#a982ff",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* extreme outcome + lesson, surfaced past the threshold */}
      <div
        className={`mt-6 overflow-hidden rounded-xl border transition-all duration-500 ${
          danger
            ? "max-h-96 border-beauty-500/35 bg-beauty-500/[0.06] px-5 py-4 opacity-100"
            : "max-h-0 border-transparent px-5 py-0 opacity-0"
        }`}
        aria-hidden={!danger}
      >
        <div className={`label-mono !text-beauty-500 ${zh ? "" : ""}`}>{zh ? "极端结果" : "Extreme outcome"}</div>
        <p key={`${s.key}-ex-${lang}`} className={`lang-fade mt-1 text-sm leading-relaxed text-beauty-300 ${zh ? "zh" : ""}`}>
          {s.extreme[lang]}
        </p>
        <div className="my-3 h-px rule-tri opacity-60" />
        <div className={`label-mono !text-good-500 !tracking-[0.2em]`}>{zh ? "教训" : "The lesson"}</div>
        <p key={`${s.key}-le-${lang}`} className={`lang-fade mt-1 text-sm leading-relaxed text-ink-100 ${zh ? "zh" : ""}`}>
          {s.lesson[lang]}
        </p>
      </div>

      <p className={`mt-4 text-xs leading-relaxed text-ink-500 ${zh ? "zh" : ""}`}>
        {zh
          ? "「当一项度量成为目标，它便不再是一个好的度量。」对齐 AI，就是被迫把我们真正想要之物精确地写下——并直面：它有多少，从来不曾、也无法被写进任何一个指标。"
          : "“When a measure becomes a target, it ceases to be a good measure.” To align AI is to be forced to write down what we truly want — and to confront how much of it never was, and never could be, captured by any single metric."}
      </p>
    </section>
  );
}
