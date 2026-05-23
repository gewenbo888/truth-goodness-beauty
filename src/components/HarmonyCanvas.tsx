"use client";

import { useEffect, useRef } from "react";

/**
 * Hero field: a cosmic void in which a faint sacred-geometry mandala
 * (flower-of-life) turns slowly, star-particles drift in the trinity
 * hues, and three luminous centres — truth (sapphire), goodness (gold),
 * beauty (rose) — breathe in a triangle. Nearby stars link with hairlines,
 * a constellation of values forming and dissolving.
 */
const HUES = ["106,151,255", "245,196,81", "255,109,176", "169,130,255"]; // truth · good · beauty · aura

export default function HarmonyCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w = (canvas.width = canvas.clientWidth * dpr);
    let h = (canvas.height = canvas.clientHeight * dpr);

    type P = { x: number; y: number; vx: number; vy: number; r: number; hue: string };
    const COUNT = Math.min(64, Math.floor((w * h) / (30000 * dpr)));
    const LINK = 120 * dpr;
    const mk = (): P => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.32 * dpr,
      vy: (Math.random() - 0.5) * 0.32 * dpr,
      r: (0.8 + Math.random() * 2) * dpr,
      hue: HUES[(Math.random() * HUES.length) | 0],
    });
    const ps: P[] = Array.from({ length: COUNT }, mk);

    const onResize = () => {
      w = canvas.width = canvas.clientWidth * dpr;
      h = canvas.height = canvas.clientHeight * dpr;
    };
    window.addEventListener("resize", onResize);

    // a single flower-of-life unit: a central circle ringed by six
    const drawMandala = (cx: number, cy: number, R: number, rot: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.lineWidth = 0.7 * dpr;
      // two concentric rings of flower-of-life circles
      for (let ring = 0; ring < 2; ring++) {
        const n = ring === 0 ? 6 : 12;
        const rr = R * (ring === 0 ? 1 : 1.73);
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + (ring ? Math.PI / 12 : 0);
          const ox = Math.cos(a) * rr, oy = Math.sin(a) * rr;
          ctx.beginPath();
          ctx.arc(ox, oy, R, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(169,130,255,${0.05 - ring * 0.018})`;
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(169,130,255,0.06)";
      ctx.stroke();
      // outer halo ring + radial spokes
      ctx.beginPath();
      ctx.arc(0, 0, R * 3.4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(106,151,255,0.05)";
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * R * 1.2, Math.sin(a) * R * 1.2);
        ctx.lineTo(Math.cos(a) * R * 3.4, Math.sin(a) * R * 3.4);
        ctx.strokeStyle = "rgba(196,168,255,0.04)";
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawOrb = (cx: number, cy: number, R: number, hue: string, phase: number) => {
      const b = 0.5 + 0.5 * Math.sin(t * 0.018 + phase);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
      g.addColorStop(0, `rgba(${hue},${0.22 + b * 0.16})`);
      g.addColorStop(0.5, `rgba(${hue},${0.06 + b * 0.05})`);
      g.addColorStop(1, `rgba(${hue},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, (2.4 + b * 1.2) * dpr, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${hue},${0.7 + b * 0.3})`;
      ctx.fill();
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      t += 1;

      // sacred geometry, centred a little above middle
      drawMandala(w * 0.5, h * 0.46, Math.min(w, h) * 0.085, t * 0.0006);

      // the three breathing centres in a triangle
      const cx = w * 0.5, cy = h * 0.46, S = Math.min(w, h) * 0.26;
      drawOrb(cx, cy - S, S * 1.5, HUES[0], 0); // truth, top
      drawOrb(cx - S * 0.92, cy + S * 0.6, S * 1.5, HUES[1], 2.1); // goodness, lower-left
      drawOrb(cx + S * 0.92, cy + S * 0.6, S * 1.5, HUES[2], 4.2); // beauty, lower-right

      // star links
      for (let i = 0; i < ps.length; i++) {
        const a = ps[i];
        for (let j = i + 1; j < ps.length; j++) {
          const b = ps[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${a.hue},${(1 - d / LINK) * 0.22})`;
            ctx.lineWidth = 0.6 * dpr;
            ctx.stroke();
          }
        }
      }

      for (const p of ps) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const tw = 0.6 + 0.4 * Math.sin(t * 0.05 + p.x * 0.01);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${0.85 * tw})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},0.06)`;
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}
