"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell } from "./_lib";

export default function Scene09() {
  const trigger = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLDivElement>(null);
  const line2 = useRef<HTMLDivElement>(null);
  const rule = useRef<HTMLDivElement>(null);
  const closing = useRef<HTMLDivElement>(null);
  const meta = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const shockRef = useRef<{ x: number; y: number; t: number; active: boolean }>(
    { x: 0, y: 0, t: 0, active: false },
  );

  // Scroll-driven entrance
  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);

      gsap.set(field.current, { opacity: 0 });
      gsap.set(line1.current, { opacity: 0, y: 28 });
      gsap.set(line2.current, { opacity: 0, y: 36, clipPath: "inset(0 0 100% 0)" });
      gsap.set(rule.current, { scaleX: 0, transformOrigin: "left" });
      gsap.set(closing.current, { opacity: 0, y: 30 });
      gsap.set(meta.current, { opacity: 0, y: 16 });
      gsap.set(hint.current, { opacity: 0 });

      tl.to(field.current, { opacity: 1, duration: 0.16 }, 0.02);
      tl.to(line1.current, { opacity: 1, y: 0, duration: 0.12 }, 0.12);
      tl.to(rule.current, { scaleX: 1, duration: 0.16 }, 0.24);
      tl.to(line2.current, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.22 }, 0.34);
      tl.to(closing.current, { opacity: 1, y: 0, duration: 0.18 }, 0.6);
      tl.to(meta.current, { opacity: 0.7, y: 0, duration: 0.14 }, 0.66);
      tl.to(hint.current, { opacity: 0.65, duration: 0.12 }, 0.78);
    }, trigger);
    return () => ctx.revert();
  }, []);

  // Interactive particle constellation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ctx = canvas.getContext("2d")!;
    let cssW = parent.clientWidth;
    let cssH = parent.clientHeight;

    const resize = () => {
      cssW = parent.clientWidth;
      cssH = parent.clientHeight;
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const isMobile = cssW < 768;
    const N = isMobile ? 110 : 200;
    const LINK = isMobile ? 70 : 88;
    const LINK2 = LINK * LINK;
    const CURSOR_LINK = isMobile ? 110 : 150;
    const ATTRACT_R = 280;

    interface P {
      x: number; y: number;
      vx: number; vy: number;
      r: number;
      isRed: boolean;
      brightness: number;
      seed: number;
    }

    const pts: P[] = Array.from({ length: N }, () => ({
      x: Math.random() * cssW,
      y: Math.random() * cssH,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: 0.7 + Math.random() * 1.6,
      isRed: Math.random() < 0.11,
      brightness: 0.28 + Math.random() * 0.55,
      seed: Math.random() * 1000,
    }));

    let frameId: number;
    let t = 0;

    const draw = () => {
      t += 0.0095;
      const w = cssW;
      const h = cssH;

      // Trail fade — leaves soft ghosting on cursor wakes
      ctx.fillStyle = "rgba(5,5,5,0.16)";
      ctx.fillRect(0, 0, w, h);

      const { x: mx, y: my, active } = mouseRef.current;

      // ── Shockwave tick ──────────────────────────────
      let shockR = 0;
      let shockI = 0;
      if (shockRef.current.active) {
        shockRef.current.t += 0.028;
        shockR = shockRef.current.t * 360;
        shockI = Math.max(0, 1 - shockRef.current.t);
        if (shockRef.current.t > 1) {
          shockRef.current.active = false;
          shockRef.current.t = 0;
        }
      }

      // ── Update particles ────────────────────────────
      for (const p of pts) {
        // Gentle wandering drift (twin sine flow)
        const fa =
          Math.sin(p.x * 0.0045 + t * 0.32 + p.seed * 0.002) +
          Math.cos(p.y * 0.0052 - t * 0.21 + p.seed * 0.003);
        p.vx += Math.cos(fa) * 0.014;
        p.vy += Math.sin(fa) * 0.014;

        if (active) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < ATTRACT_R && d > 0) {
            const inf = (1 - d / ATTRACT_R) * (1 - d / ATTRACT_R);
            // Strong gravitational pull, weaker very close so they orbit
            const strength = d > 30 ? 0.55 : 0.15;
            p.vx += (dx / d) * inf * strength;
            p.vy += (dy / d) * inf * strength;
          }
        }

        if (shockRef.current.active) {
          const dx = p.x - shockRef.current.x;
          const dy = p.y - shockRef.current.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const band = 60;
          if (Math.abs(d - shockR) < band) {
            const force = (1 - Math.abs(d - shockR) / band) * shockI * 7;
            const dd = Math.max(d, 1);
            p.vx += (dx / dd) * force;
            p.vy += (dy / dd) * force;
          }
        }

        p.vx *= 0.92;
        p.vy *= 0.92;

        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > 3.6) {
          p.vx = (p.vx / spd) * 3.6;
          p.vy = (p.vy / spd) * 3.6;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }

      // ── Connection lines ───────────────────────────
      // Spatial grid for O(n) neighbor checks instead of O(n²)
      const cell = LINK;
      const cols = Math.ceil(w / cell) + 2;
      const grid: number[][] = Array.from({ length: cols * (Math.ceil(h / cell) + 2) }, () => []);
      const cellAt = (x: number, y: number) =>
        Math.floor(x / cell) * (Math.ceil(h / cell) + 2) + Math.floor(y / cell);

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const idx = cellAt(p.x, p.y);
        if (grid[idx]) grid[idx].push(i);
      }

      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const cx = Math.floor(a.x / cell);
        const cy = Math.floor(a.y / cell);
        const rows = Math.ceil(h / cell) + 2;
        for (let ox = -1; ox <= 1; ox++) {
          for (let oy = -1; oy <= 1; oy++) {
            const ncx = cx + ox;
            const ncy = cy + oy;
            if (ncx < 0 || ncy < 0) continue;
            const cellIdx = ncx * rows + ncy;
            const bucket = grid[cellIdx];
            if (!bucket) continue;
            for (const j of bucket) {
              if (j <= i) continue;
              const b = pts[j];
              const dx = a.x - b.x;
              const dy = a.y - b.y;
              const d2 = dx * dx + dy * dy;
              if (d2 < LINK2) {
                const dist = Math.sqrt(d2);
                const alpha = (1 - dist / LINK) * 0.22;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle =
                  a.isRed || b.isRed
                    ? `rgba(217,52,28,${alpha * 0.85})`
                    : `rgba(245,241,234,${alpha})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
              }
            }
          }
        }

        // Cursor connection lines — only for particles near cursor
        if (active) {
          const dx = a.x - mx;
          const dy = a.y - my;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < CURSOR_LINK) {
            const alpha = (1 - d / CURSOR_LINK) * 0.42;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = a.isRed
              ? `rgba(217,52,28,${alpha})`
              : `rgba(245,241,234,${alpha * 0.95})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // ── Draw particles ──────────────────────────────
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isRed
          ? `rgba(217,52,28,${p.brightness})`
          : `rgba(245,241,234,${p.brightness})`;
        ctx.fill();
      }

      // ── Cursor halo + dot ───────────────────────────
      if (active) {
        const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 95);
        grad.addColorStop(0, "rgba(245,241,234,0.18)");
        grad.addColorStop(0.5, "rgba(217,52,28,0.05)");
        grad.addColorStop(1, "rgba(245,241,234,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(mx - 95, my - 95, 190, 190);

        ctx.beginPath();
        ctx.arc(mx, my, 3, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245,241,234,0.95)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(mx, my, 18, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(245,241,234,0.32)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // ── Shockwave ring ──────────────────────────────
      if (shockRef.current.active) {
        ctx.beginPath();
        ctx.arc(shockRef.current.x, shockRef.current.y, shockR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(217,52,28,${shockI * 0.7})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(shockRef.current.x, shockRef.current.y, shockR * 0.78, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245,241,234,${shockI * 0.35})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { ...mouseRef.current, active: false };
  };

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    shockRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      t: 0,
      active: true,
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const touch = e.touches[0];
    mouseRef.current = {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
      active: true,
    };
  };

  const handleTouchEnd = () => {
    mouseRef.current = { ...mouseRef.current, active: false };
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const touch = e.touches[0];
    shockRef.current = {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
      t: 0,
      active: true,
    };
  };

  return (
    <SceneShell id="scene-09" heightVh={300} triggerRef={trigger} bgClass="bg-ink">
      <div className="relative h-full w-full overflow-hidden text-paper" data-cursor-theme="dark">
        <div ref={field} className="final-field absolute inset-0">
          <div className="final-vignette absolute inset-0" />
        </div>

        <canvas
          ref={canvasRef}
          className="absolute inset-0"
          style={{ cursor: "none" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchStart={handleTouchStart}
        />

        <div className="pointer-events-none absolute left-[7vw] right-[7vw] top-[14vh] z-10">
          <div ref={line1} className="mono-tag text-red mb-7">
            to be continued
          </div>
          <div ref={rule} className="mb-9 h-px w-full bg-paper/35" />
          <div
            ref={line2}
            className="serif leading-[0.98]"
            style={{ fontSize: "clamp(48px, 12vw, 112px)" }}
          >
            故事还未结束。
            <br />
            AI时代，
            <br />
            <span className="text-red">万木同行。</span>
          </div>
        </div>

        <div
          ref={closing}
          className="pointer-events-none absolute left-[7vw] bottom-[16vh] z-10 max-w-[80vw] md:max-w-[42vw]"
        >
          <div className="mono-tag text-paper/55 mb-4" style={{ letterSpacing: "0.32em" }}>
            final note
          </div>
          <div className="serif text-paper leading-[1.55]" style={{ fontSize: "clamp(17px, 4.5vw, 28px)" }}>
            心可以碎，手不能停。
            <br />
            <span className="text-red">AI时代是给年轻人的机会。</span>
          </div>
        </div>

        <div
          ref={meta}
          className="pointer-events-none absolute right-[7vw] bottom-[16vh] z-10 text-right"
        >
          <div className="mono-tag text-paper/50 leading-loose" style={{ fontSize: "11px" }}>
            2026.05
            <br />
            wild growth · ongoing
          </div>
        </div>

        <div
          ref={hint}
          className="pointer-events-none absolute bottom-[5vh] left-1/2 -translate-x-1/2 z-10 mono-tag text-paper/55"
          style={{ fontSize: "10px", letterSpacing: "0.36em" }}
        >
          <span className="mouse-hint">拖动 · 让万木相连 ── 点击 · 涟漪迸发</span>
          <span className="touch-hint">触摸 · 让万木相连 ── 点击 · 涟漪迸发</span>
        </div>

        <style>{`
          .final-field {
            background:
              radial-gradient(circle at 50% 70%, rgba(245,241,234,0.05), transparent 38%),
              radial-gradient(circle at 50% 8%, rgba(217,52,28,0.10), transparent 30%),
              linear-gradient(180deg, #050505 0%, #0b0b0b 44%, #050505 100%);
          }
          .final-vignette {
            background:
              linear-gradient(90deg, rgba(5,5,5,0.78), transparent 22%, transparent 78%, rgba(5,5,5,0.78)),
              linear-gradient(180deg, rgba(5,5,5,0.25), transparent 45%, rgba(5,5,5,0.6));
          }
        `}</style>
      </div>
    </SceneShell>
  );
}
