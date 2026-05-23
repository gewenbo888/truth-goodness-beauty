"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./lang";

/**
 * A living symmetry engine. A luminous pen traces a path; the engine mirrors
 * it across N rotational sectors, growing a mandala in the trinity hues.
 * It draws itself by default (a slow rose-curve); move your pointer over it
 * to take the pen. Beauty here is symmetry made visible and alive.
 */
const HUES = ["106,151,255", "245,196,81", "255,109,176", "169,130,255"];

export default function SymmetryEngine() {
  const { lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [order, setOrder] = useState(8);
  const orderRef = useRef(order);
  orderRef.current = order;
  const mouse = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.fillStyle = "#06050e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let prev: { x: number; y: number } | null = null;

    const tick = () => {
      const w = canvas.width, h = canvas.height;
      const cx = w / 2, cy = h / 2;
      t += 1;

      // fade for trails
      ctx.fillStyle = "rgba(6,5,14,0.045)";
      ctx.fillRect(0, 0, w, h);

      // pen position: pointer if active, else an automatic rose curve
      let pxp: number, pyp: number;
      if (mouse.current.active) {
        pxp = mouse.current.x * dpr - cx;
        pyp = mouse.current.y * dpr - cy;
      } else {
        const R = Math.min(w, h) * 0.34;
        const k = 0.013;
        const rose = Math.cos(2.5 * t * k) * 0.6 + 0.5;
        pxp = Math.cos(t * k) * R * rose;
        pyp = Math.sin(t * k * 1.3) * R * rose;
      }

      const hue = HUES[Math.floor(t * 0.01) % HUES.length];
      const n = orderRef.current;

      if (prev) {
        ctx.lineCap = "round";
        ctx.lineWidth = 1.5 * dpr;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          const ca = Math.cos(a), sa = Math.sin(a);
          // rotated segment
          const rx1 = prev.x * ca - prev.y * sa, ry1 = prev.x * sa + prev.y * ca;
          const rx2 = pxp * ca - pyp * sa, ry2 = pxp * sa + pyp * ca;
          ctx.strokeStyle = `rgba(${hue},0.55)`;
          ctx.shadowColor = `rgba(${hue},0.8)`;
          ctx.shadowBlur = 8 * dpr;
          ctx.beginPath();
          ctx.moveTo(cx + rx1, cy + ry1);
          ctx.lineTo(cx + rx2, cy + ry2);
          ctx.stroke();
          // mirrored copy (reflection across the sector axis)
          ctx.beginPath();
          ctx.moveTo(cx + rx1, cy - ry1);
          ctx.lineTo(cx + rx2, cy - ry2);
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
      }
      prev = { x: pxp, y: pyp };

      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
  };

  return (
    <div className="rounded-xl border border-ink-100/10 bg-void-950 p-4 md:p-5">
      <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: "16 / 10" }}>
        <canvas
          ref={ref}
          className="absolute inset-0 h-full w-full cursor-crosshair"
          onPointerMove={onMove}
          onPointerLeave={() => (mouse.current.active = false)}
        />
        <div className="pointer-events-none absolute left-4 top-4">
          <div className="label-mono text-beauty-400">{lang === "zh" ? "对称引擎" : "Symmetry engine"}</div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-500">{lang === "zh" ? "对称阶数" : "Symmetry order"}</span>
          <input
            type="range" min={3} max={18} value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            className="w-40 accent-beauty-500"
          />
          <span className="display text-xl text-beauty-400" style={{ minWidth: 28 }}>{order}</span>
        </div>
        <p className={`max-w-md text-xs leading-relaxed text-ink-500 ${lang === "zh" ? "zh" : ""}`}>
          {lang === "zh"
            ? "移动指针即可执笔。同一笔被镜像复制到所有扇区——混沌的一划，成为有序的花。"
            : "Move your pointer to take the pen. One stroke is mirrored across every sector — a chaotic gesture becomes an ordered flower."}
        </p>
      </div>
    </div>
  );
}
