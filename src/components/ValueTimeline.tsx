"use client";

import { useState } from "react";
import { VALUE_TIMELINE, ACCENT } from "./content";
import { useLang } from "./lang";

/**
 * The four-billion-year ascent of value, rendered as a vertical timeline.
 * A central glowing spine; each event a node coloured by its transcendental,
 * alternating left/right on desktop and stacking on mobile. Hover intensifies
 * the node's glow — value gathering light as it climbs.
 */
export default function ValueTimeline() {
  const { lang } = useLang();
  const [hover, setHover] = useState<number | null>(null);
  const zh = lang === "zh" ? "zh" : "";

  return (
    <div className="rounded-xl border border-ink-100/10 bg-void-900/60 p-5 md:p-8">
      <div className="relative">
        {/* central glowing spine */}
        <div
          className="pointer-events-none absolute left-[22px] top-2 bottom-2 w-px md:left-1/2 md:-translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(106,151,255,0.5) 8%, rgba(245,196,81,0.45) 38%, rgba(255,109,176,0.45) 68%, rgba(169,130,255,0.6) 100%)",
            boxShadow: "0 0 18px -2px rgba(169,130,255,0.45)",
          }}
        />

        <ol className="space-y-7 md:space-y-12">
          {VALUE_TIMELINE.map((ev, i) => {
            const color = ACCENT[ev.k];
            const on = hover === i;
            const left = i % 2 === 0; // alternate sides on desktop
            return (
              <li
                key={i}
                className={`relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-12 ${left ? "" : "md:[&>*:first-child]:col-start-2"}`}
              >
                {/* node + content cell */}
                <div
                  className={`rise-in ${left ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}`}
                  style={{ animationDelay: `${i * 70}ms` }}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                >
                  {/* node dot — sits on the spine */}
                  <span
                    aria-hidden
                    className="absolute left-[22px] top-1.5 -translate-x-1/2 md:left-1/2"
                    style={{ zIndex: 2 }}
                  >
                    <span
                      className="block rounded-full transition-all duration-300"
                      style={{
                        width: on ? 16 : 12,
                        height: on ? 16 : 12,
                        background: color,
                        boxShadow: on
                          ? `0 0 22px 4px ${color}, 0 0 4px 1px ${color}`
                          : `0 0 10px 1px ${color}88`,
                      }}
                    />
                  </span>

                  <div
                    className={`label-mono mb-1 transition-colors ${zh}`}
                    style={{ color, letterSpacing: "0.18em" }}
                  >
                    <span key={lang} className="lang-fade">{ev.when[lang]}</span>
                  </div>
                  <h4
                    className={`display text-xl md:text-2xl leading-tight text-ink-50 ${zh}`}
                    style={on ? { textShadow: `0 0 24px ${color}aa` } : undefined}
                  >
                    <span key={lang} className="lang-fade">{ev.title[lang]}</span>
                  </h4>
                  <p className={`mt-1.5 text-sm leading-relaxed text-ink-300 ${zh}`}>
                    <span key={lang} className="lang-fade">{ev.desc[lang]}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
