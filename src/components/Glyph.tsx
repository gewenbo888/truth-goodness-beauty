"use client";

/**
 * Procedural sacred-geometry glyphs — the visual signature of each creation.
 * Each archetype is a small generative diagram (vesica, arch, cross, lattice,
 * spiral, star, wave, circle) drawn as glowing thin strokes in the creation's
 * accent colour, with occasional white highlights. Abstract on purpose: a work
 * is a shape of thought, not a picture of a thing.
 */

const HL = "#f7f4ff"; // ink-50 highlight

type GlyphProps = { archetype: string; size?: number; accent?: string };

function paths(archetype: string, a: string): React.ReactNode {
  switch (archetype) {
    // two overlapping circles (vesica piscis) + central almond highlight
    case "vesica": {
      return (
        <>
          <circle cx="38" cy="50" r="24" fill="none" stroke={a} strokeWidth="1.6" opacity="0.7" />
          <circle cx="62" cy="50" r="24" fill="none" stroke={a} strokeWidth="1.6" opacity="0.7" />
          <path
            d="M 50 28 A 24 24 0 0 1 50 72 A 24 24 0 0 1 50 28 Z"
            fill={a}
            opacity="0.16"
            stroke={HL}
            strokeWidth="1.1"
          />
          <line x1="50" y1="28" x2="50" y2="72" stroke={HL} strokeWidth="0.7" opacity="0.6" />
        </>
      );
    }
    // a rounded temple arch with columns and proportional lines
    case "arch": {
      return (
        <>
          <path
            d="M 24 80 L 24 46 A 26 26 0 0 1 76 46 L 76 80"
            fill="none"
            stroke={a}
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* columns */}
          <line x1="33" y1="80" x2="33" y2="50" stroke={a} strokeWidth="1.1" opacity="0.55" />
          <line x1="67" y1="80" x2="67" y2="50" stroke={a} strokeWidth="1.1" opacity="0.55" />
          {/* entablature + base */}
          <line x1="18" y1="80" x2="82" y2="80" stroke={a} strokeWidth="1.4" opacity="0.7" />
          <line x1="22" y1="46" x2="78" y2="46" stroke={a} strokeWidth="0.8" opacity="0.4" />
          {/* keystone highlight */}
          <line x1="50" y1="20" x2="50" y2="32" stroke={HL} strokeWidth="0.9" opacity="0.7" />
        </>
      );
    }
    // an equal-armed cross within a circle with radiating ticks
    case "cross": {
      const ticks: React.ReactNode[] = [];
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const r1 = 30, r2 = 35;
        ticks.push(
          <line
            key={`t${i}`}
            x1={50 + Math.cos(ang) * r1}
            y1={50 + Math.sin(ang) * r1}
            x2={50 + Math.cos(ang) * r2}
            y2={50 + Math.sin(ang) * r2}
            stroke={a}
            strokeWidth="1"
            opacity="0.5"
          />
        );
      }
      return (
        <>
          <circle cx="50" cy="50" r="26" fill="none" stroke={a} strokeWidth="1.4" opacity="0.7" />
          <line x1="50" y1="24" x2="50" y2="76" stroke={a} strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
          <line x1="24" y1="50" x2="76" y2="50" stroke={a} strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
          {ticks}
          <circle cx="50" cy="50" r="3" fill={HL} />
        </>
      );
    }
    // a 4×4 node grid with connecting lines (crystalline lattice)
    case "lattice": {
      const els: React.ReactNode[] = [];
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++) {
          const x = 24 + i * 17, y = 24 + j * 17;
          els.push(<circle key={`n${i}${j}`} cx={x} cy={y} r="2.4" fill={a} opacity="0.8" />);
          if (i < 3) els.push(<line key={`h${i}${j}`} x1={x} y1={y} x2={x + 17} y2={y} stroke={a} strokeWidth="0.8" opacity="0.4" />);
          if (j < 3) els.push(<line key={`v${i}${j}`} x1={x} y1={y} x2={x} y2={y + 17} stroke={a} strokeWidth="0.8" opacity="0.4" />);
        }
      els.push(<circle key="ctr" cx="58.5" cy="58.5" r="2.4" fill={HL} />);
      return <>{els}</>;
    }
    // a golden / logarithmic spiral from centre
    case "spiral": {
      let d = "M 50 50";
      for (let i = 0; i <= 100; i++) {
        const ang = i * 0.3;
        const r = 0.9 * Math.exp(0.085 * ang);
        if (r > 46) break;
        d += ` L ${50 + Math.cos(ang) * r} ${50 + Math.sin(ang) * r}`;
      }
      return (
        <>
          <path d={d} fill="none" stroke={a} strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
          <circle cx="50" cy="50" r="2.6" fill={HL} />
        </>
      );
    }
    // a hexagram / 6-point star (two interlocking triangles) with a centre dot
    case "star": {
      const pt = (ang: number, r: number) => `${50 + Math.cos(ang) * r},${50 + Math.sin(ang) * r}`;
      const up = `${pt(-Math.PI / 2, 30)} ${pt(-Math.PI / 2 + (2 * Math.PI) / 3, 30)} ${pt(-Math.PI / 2 + (4 * Math.PI) / 3, 30)}`;
      const dn = `${pt(Math.PI / 2, 30)} ${pt(Math.PI / 2 + (2 * Math.PI) / 3, 30)} ${pt(Math.PI / 2 + (4 * Math.PI) / 3, 30)}`;
      return (
        <>
          <polygon points={up} fill="none" stroke={a} strokeWidth="1.6" opacity="0.8" />
          <polygon points={dn} fill="none" stroke={a} strokeWidth="1.6" opacity="0.8" />
          <circle cx="50" cy="50" r="12" fill={a} opacity="0.1" />
          <circle cx="50" cy="50" r="3" fill={HL} />
        </>
      );
    }
    // 3 stacked sine waves at different opacities
    case "wave": {
      const mk = (off: number, op: number, key: string) => {
        let d = `M 10 ${50 + off}`;
        for (let x = 10; x <= 90; x += 2) d += ` L ${x} ${50 + off - Math.sin((x - 10) / 10) * 14}`;
        return <path key={key} d={d} fill="none" stroke={a} strokeWidth="1.8" opacity={op} strokeLinecap="round" />;
      };
      return (
        <>
          {mk(-14, 0.35, "w1")}
          {mk(0, 0.75, "w2")}
          {mk(14, 0.35, "w3")}
        </>
      );
    }
    // concentric / overlapping circles — a flower-of-life motif
    case "circle": {
      const els: React.ReactNode[] = [];
      const r = 16;
      els.push(<circle key="c0" cx="50" cy="50" r={r} fill="none" stroke={a} strokeWidth="1.4" opacity="0.75" />);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        els.push(
          <circle
            key={`c${i}`}
            cx={50 + Math.cos(ang) * r}
            cy={50 + Math.sin(ang) * r}
            r={r}
            fill="none"
            stroke={a}
            strokeWidth="1.2"
            opacity="0.5"
          />
        );
      }
      els.push(<circle key="cout" cx="50" cy="50" r={r * 2} fill="none" stroke={a} strokeWidth="1" opacity="0.3" />);
      els.push(<circle key="cdot" cx="50" cy="50" r="2.4" fill={HL} />);
      return <>{els}</>;
    }
    // default: a single ring
    default:
      return (
        <>
          <circle cx="50" cy="50" r="26" fill="none" stroke={a} strokeWidth="1.8" opacity="0.8" />
          <circle cx="50" cy="50" r="3" fill={HL} />
        </>
      );
  }
}

export default function Glyph({ archetype, size = 80, accent = "#a982ff" }: GlyphProps) {
  const fid = `g-${archetype}`;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="block">
      <defs>
        <filter id={fid} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${fid})`}>{paths(archetype, accent)}</g>
    </svg>
  );
}
