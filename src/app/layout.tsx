import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN = "Truth · Goodness · Beauty Engine — The Nature of Truth, Morality, Beauty, Consciousness & Civilizational Values";
const TITLE_ZH = "真善美引擎 · 真理、道德、美、意识与文明价值的本质";
const DESC =
  "A civilisation-scale, fully bilingual exploration of truth, goodness and beauty — how value emerged from evolution, how humans seek meaning beyond survival, and how truth-seeking, moral coordination, aesthetic sensitivity and compassion may be intelligence's deepest attempts to align with reality, harmony and transcendence. Spans philosophy, ethics, religion, art, mathematics, music, consciousness and AI alignment.";

export const metadata: Metadata = {
  metadataBase: new URL("https://truth-goodness-beauty.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "truth", "goodness", "beauty", "the good", "morality", "ethics", "aesthetics", "consciousness",
    "meaning", "wisdom", "transcendence", "harmony", "value systems", "civilizational values",
    "philosophy", "epistemology", "virtue ethics", "Confucian ethics", "Buddhism", "Taoism",
    "evolutionary morality", "moral philosophy", "beauty perception", "symmetry", "golden ratio",
    "sacred geometry", "mathematics and music", "harmony", "religion", "AI alignment", "synthetic values",
    "future of civilization", "the transcendentals", "truth goodness beauty",
    "真", "善", "美", "真善美", "真理", "道德", "美学", "意识", "意义", "智慧", "超越", "和谐",
    "价值系统", "文明价值", "哲学", "认识论", "美德伦理", "儒家伦理", "佛教", "道家",
    "进化道德", "审美", "对称", "黄金比例", "神圣几何", "数学与音乐", "宗教", "AI对齐", "文明未来",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Truth · Goodness · Beauty Engine · 真善美引擎 — The Nature of Truth, Morality, Beauty, Consciousness & Civilizational Values" }],
    title: TITLE_EN,
    description:
      "Truth, goodness and beauty may be humanity's deepest attempts to align intelligence with reality, harmony and meaning. A bilingual atlas across philosophy, ethics, religion, art, mathematics, music, consciousness and AI alignment.",
    url: "https://truth-goodness-beauty.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Truth beyond illusion, goodness beyond selfishness, beauty beyond utility — the highest symbolic structures humans have ever built.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#06050e" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,500;1,600&family=Spectral:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Space+Mono:wght@400;700&family=Noto+Serif+SC:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://truth-goodness-beauty.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ink-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
