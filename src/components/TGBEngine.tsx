"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, PANELS, TRINITY, ACCENT, TRANSCENDENCE_NET } from "./content";
import HarmonyCanvas from "./HarmonyCanvas";
import ValueTimeline from "./ValueTimeline";
import TruthLens from "./TruthLens";
import MoralSimulator from "./MoralSimulator";
import SymmetryEngine from "./SymmetryEngine";
import HarmonicEngine from "./HarmonicEngine";
import GoldenRatio from "./GoldenRatio";
import NetworkGraph from "./NetworkGraph";
import WorksGallery from "./WorksGallery";
import AlignmentSim from "./AlignmentSim";
import FutureSim from "./FutureSim";
import ValueModel from "./ValueModel";

const VIS: Record<string, ReactNode> = {
  origin: <ValueTimeline />,
  truth: <TruthLens />,
  goodness: <MoralSimulator />,
  beauty: <SymmetryEngine />,
  harmony: (
    <div className="space-y-6">
      <HarmonicEngine />
      <GoldenRatio />
    </div>
  ),
  religion: <NetworkGraph net={TRANSCENDENCE_NET} />,
  art: <WorksGallery />,
  ai: <AlignmentSim />,
  future: <FutureSim />,
};

/* ---------- trinity emblem (three interlocking circles) ---------- */
function Emblem({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className="block">
      <g fill="none" strokeWidth="1.4">
        <circle cx="16" cy="11.5" r="6.1" stroke="#6a97ff" />
        <circle cx="11" cy="20" r="6.1" stroke="#f5c451" />
        <circle cx="21" cy="20" r="6.1" stroke="#ff6db0" />
      </g>
      <circle cx="16" cy="16.9" r="1.4" fill="#c4a8ff" />
    </svg>
  );
}

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-ink-100/10 bg-void-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-md border border-aura-500/30 bg-void-800"><Emblem /></div>
        <div className="leading-tight">
          <div className="display text-lg text-ink-50">Truth · Goodness · Beauty</div>
          <div className="zh text-[0.62rem] text-ink-500">真 · 善 · 美 引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ink-500 lg:flex">
        <a href="#origin" className="hover:text-aura-400">Origin</a>
        <a href="#truth" className="hover:text-truth-400">Truth</a>
        <a href="#goodness" className="hover:text-good-400">Goodness</a>
        <a href="#beauty" className="hover:text-beauty-400">Beauty</a>
        <a href="#religion" className="hover:text-aura-400">Religion</a>
        <a href="#ai" className="hover:text-truth-400">AI</a>
        <a href="#model" className="hover:text-aura-400">Model</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-aura-400 hover:text-ink-50 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0"><HarmonyCanvas /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-void-950/30 via-transparent to-void-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · the transcendentals</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ink-500">
          EN · 中文 · truth × goodness × beauty × consciousness × value
        </div>
        <h1 className="display mt-6 text-6xl leading-[0.95] text-ink-50 md:text-8xl">
          <span className="trinity-text">Truth · Goodness · Beauty</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ink-200 md:text-5xl">真 · 善 · 美 · 引擎</h2>

        <p className="mt-9 max-w-2xl font-serif text-lg leading-relaxed text-ink-100 md:text-xl">
          <T v={{
            en: "Human civilization is not only a struggle for survival. It is also a search for truth beyond illusion, goodness beyond selfishness, and beauty beyond utility. This is an atlas of that search — across philosophy, ethics, religion, art, mathematics, music, consciousness and the minds we are now building.",
            zh: "人类文明不只是一场生存的搏斗。它也是一场探寻——去寻找超越幻象的真、超越自私的善、超越功用的美。这是一张关于那场探寻的图志——它横跨哲学、伦理、宗教、艺术、数学、音乐、意识，以及我们如今正在建造的心智。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl panel rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 font-serif text-xl leading-relaxed text-ink-50 md:text-2xl">
            <T v={{
              en: "Truth, goodness and beauty may be humanity's deepest attempts to align intelligence with reality, harmony and meaning.",
              zh: "真、善、美，或许是人类把智能与实在、和谐、意义相对齐的、最深的努力。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-500">
          <span>10 systems · 十大系统</span>
          <span>7 value dimensions · 七维价值</span>
          <span>philosophy · ethics · aesthetics · alignment</span>
        </div>
      </div>
    </section>
  );
}

/* The three transcendentals, as a triptych */
function Triptych() {
  const { lang } = useLang();
  return (
    <section className="relative border-t border-ink-100/10 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="label-mono">The three · 三者</div>
          <h2 className="display mt-3 text-4xl text-ink-50 md:text-5xl">
            <T v={{ en: "Three names for one alignment", zh: "同一种对齐的三个名字" }} />
          </h2>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRINITY.map((tr) => {
            const c = ACCENT[tr.key];
            return (
              <div key={tr.key} className="panel relative overflow-hidden rounded-xl p-7 text-center">
                <div className="pointer-events-none absolute inset-x-0 -top-10 mx-auto h-32 w-32 rounded-full breathe" style={{ background: `radial-gradient(circle, ${c}55, transparent 70%)` }} />
                <div className="relative display text-7xl" style={{ color: c, textShadow: `0 0 40px ${c}99` }}>{tr.han}</div>
                <div className="mt-2 display text-2xl text-ink-50">{tr.en}</div>
                <p key={tr.key + lang} className={`lang-fade mt-4 font-serif text-[0.95rem] leading-relaxed text-ink-200 ${lang === "zh" ? "zh" : ""}`}>{tr.gloss[lang]}</p>
                <div className="mx-auto mt-5 h-px w-12" style={{ background: c, opacity: 0.5 }} />
                <p key={"q" + tr.key + lang} className={`lang-fade mt-4 font-mono text-[0.66rem] italic leading-relaxed text-ink-500 ${lang === "zh" ? "zh" : ""}`}>{tr.question[lang]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ConceptPanels({ id }: { id: string }) {
  const { lang } = useLang();
  const set = PANELS[id];
  if (!set) return null;
  return (
    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {set.map((c, i) => (
        <div key={i} className="panel rounded-xl p-5">
          <div key={`t-${lang}`} className={`display text-xl lang-fade ${lang === "zh" ? "zh" : ""}`} style={{ color: c.k ? ACCENT[c.k] : "#c4a8ff" }}>{c.t[lang]}</div>
          <p key={`d-${lang}`} className={`mt-2 text-sm leading-relaxed text-ink-300 lang-fade ${lang === "zh" ? "zh" : ""}`}>{c.d[lang]}</p>
        </div>
      ))}
    </div>
  );
}

function SectionBlock({ num, id, title, sub, body, accent, vis }: {
  num: string; id: string; title: { en: string; zh: string }; sub: { en: string; zh: string }; body: { en: string; zh: string }; accent: keyof typeof ACCENT; vis?: ReactNode;
}) {
  const c = ACCENT[accent];
  return (
    <section id={id} className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl" style={{ color: c, opacity: 0.4 }}>{num}</span>
          <div>
            <h2 className="display text-4xl text-ink-50 md:text-5xl"><T v={title} /></h2>
            <h3 className="mt-1 text-lg" style={{ color: c }}><T v={sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-tri opacity-70" />
        <p className="mt-8 max-w-3xl font-serif text-lg leading-relaxed text-ink-200"><T v={body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
        <ConceptPanels id={id} />
      </div>
    </section>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-void-950 text-ink-100">
      <Header />
      <Hero />

      {/* marquee */}
      <div className="border-y border-ink-100/10 bg-void-900 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-aura-400/80">
          {(lang === "zh"
            ? "真 · 善 · 美 · 意识 · 道德 · 美学 · 意义 · 和谐 · 超越 · 智慧 · 价值 · 真善美是智能与实在对齐的最深努力 · "
            : "TRUTH · GOODNESS · BEAUTY · CONSCIOUSNESS · MORALITY · AESTHETICS · MEANING · HARMONY · TRANSCENDENCE · WISDOM · VALUE · ").repeat(2)}
        </div>
      </div>

      <Triptych />

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} num={s.num} id={s.id} title={s.title} sub={s.sub} body={s.body} accent={s.accent} vis={VIS[s.id]} />
      ))}

      {/* meta-model */}
      <section id="model" className="relative border-t border-ink-100/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Meta-model · 元模型</div>
          <h2 className="display mt-3 text-4xl text-ink-50 md:text-5xl">
            <T v={{ en: "Civilizational Value Strength", zh: "文明价值强度" }} />
          </h2>
          <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-ink-200">
            <T v={{
              en: "Value strength = truth-seeking + moral coordination + aesthetic sensitivity + symbolic depth + long-term orientation + compassion capacity + meaning generation. Score any civilization across these seven and its distinctive shape appears: Greece spikes on truth and beauty, Confucian China on moral order and the long view, Buddhist India on compassion and meaning. The aspirational target — an aligned future — keeps all seven high at once.",
              zh: "价值强度 = 求真 + 道德协调 + 审美敏感 + 符号深度 + 长期取向 + 慈悲容量 + 意义生成。把任意一个文明在这七维上打分，它独特的形状便会显现：希腊在真与美上尖峰，儒家中国在道德秩序与长远眼光上尖峰，佛教印度在慈悲与意义上尖峰。而那个理想的标靶——一个对齐的未来——使七维同时保持高位。",
            }} />
          </p>
          <div className="mt-12"><ValueModel /></div>
        </div>
      </section>

      {/* closing */}
      <section className="relative border-t border-ink-100/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ink-50 md:text-6xl">
            <T v={{ en: "Truth beyond illusion. Goodness beyond selfishness. Beauty beyond utility.", zh: "超越幻象的真。超越自私的善。超越功用的美。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl font-serif text-lg leading-relaxed text-ink-300">
            <T v={{
              en: "These are not luxuries layered on top of survival. They may be the deepest thing intelligence does — the attempt to align itself with what is real, what is right, and what is whole. A civilization that keeps reaching for all three, and now teaches them to the minds it builds, is doing the oldest work there is: turning mere existence into meaning.",
              zh: "它们并非叠加在生存之上的奢侈。它们或许是智能所做之事中最深的一件——把自身与「何为真实、何为正当、何为完整」相对齐的努力。一个不断伸手去够这三者、并如今把它们教给自己所建造之心智的文明，正在做着最古老的那件工作：把单纯的存在，转化为意义。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-aura-500/25 bg-void-900 p-5">
            <p className="text-xs leading-relaxed text-ink-500">
              <T v={{
                en: "A conceptual and educational resource on the transcendentals, drawing on philosophy, ethics, religious studies, cognitive science, aesthetics and AI alignment. It compares traditions in good faith and takes no single one as the final word — these questions remain, gloriously, open.",
                zh: "一份关于「超越性价值」的概念性、教育性资料，取材于哲学、伦理学、宗教研究、认知科学、美学与 AI 对齐。它以善意比较各传统，不以任何一者为定论——这些问题，依旧光荣地悬而未决。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-tri" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-aura-400/70">
            Truth · Goodness · Beauty Engine · 真善美引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      <footer className="border-t border-ink-100/10 bg-void-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2"><Emblem size={22} /><span className="display text-xl text-ink-50">Truth · Goodness · Beauty</span></div>
            <div className="zh mt-1 text-sm text-ink-300">真 · 善 · 美 引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500">
              <T v={{ en: "The nature of truth, morality, beauty, consciousness and civilizational values.", zh: "真理、道德、美、意识与文明价值的本质。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-ink-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-aura-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ink-300">
              <li><a href="https://sanyuan.psyverse.fun" className="hover:text-aura-300">Triadic Atlas · 三元图志</a></li>
              <li><a href="https://meta-civilization.psyverse.fun" className="hover:text-aura-300">Meta-Civilization · 元文明</a></li>
              <li><a href="https://ai-genesis.psyverse.fun" className="hover:text-aura-300">AI Genesis · AI 创世</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-aura-400 hover:text-ink-50">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-tri" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ink-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function TGBEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
