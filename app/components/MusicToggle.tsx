"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export default function MusicToggle({
  src = "music/bgm.mp3",
  initialVolume = 0.45,
}: {
  src?: string;
  initialVolume?: number;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [gateOpen, setGateOpen] = useState(true);
  const [entering, setEntering] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0, active: false });
  const enteringRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = initialVolume;
    audio.preload = "auto";
    audioRef.current = audio;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, [src, initialVolume]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cssW = window.innerWidth;
    let cssH = window.innerHeight;

    const resize = () => {
      cssW = window.innerWidth;
      cssH = window.innerHeight;
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ctx = canvas.getContext("2d")!;
    resize();
    window.addEventListener("resize", resize);

    // ── Particle system ──────────────────────────────────────────────
    const N = cssW < 768 ? 220 : 400;

    interface P {
      x: number; y: number;
      vx: number; vy: number;
      r: number; isRed: boolean; alpha: number;
      px: number; py: number; // previous position for trail
    }

    const make = (): P => ({
      x: Math.random() * cssW, y: Math.random() * cssH,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: 0.7 + Math.random() * 1.5,
      isRed: Math.random() < 0.13,
      alpha: 0.2 + Math.random() * 0.55,
      px: 0, py: 0,
    });

    const pts: P[] = Array.from({ length: N }, make);
    pts.forEach((p) => { p.px = p.x; p.py = p.y; });

    let t = 0;
    let frameId: number;
    let enterTime: number | null = null;

    // Organic flow field — layered sine/cosine, no Perlin overhead
    const flowAngle = (x: number, y: number) =>
      Math.sin(x * 0.0022 + t * 0.26) * Math.PI * 1.8 +
      Math.cos(y * 0.0028 - t * 0.17) * Math.PI * 1.1 +
      Math.sin((x - y) * 0.0013 + t * 0.38) * Math.PI * 0.6;

    // Initial fill
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, cssW, cssH);

    const draw = (now: number) => {
      t += 0.013;

      if (enteringRef.current && enterTime === null) enterTime = now;
      const ep = enterTime !== null ? Math.min((now - enterTime) / 680, 1) : 0;

      // Trail fade — heavier during entry so particles vanish cleanly
      ctx.fillStyle = `rgba(5,5,5,${0.13 + ep * 0.55})`;
      ctx.fillRect(0, 0, cssW, cssH);

      const { x: mx, y: my, vx: mvx, vy: mvy, active } = mouseRef.current;
      const mspd = Math.sqrt(mvx * mvx + mvy * mvy);
      const cx = cssW / 2;
      const cy = cssH / 2;

      for (const p of pts) {
        p.px = p.x;
        p.py = p.y;

        if (ep > 0) {
          // ── Entry: explode particles outward from center ──
          const dx = p.x - cx;
          const dy = p.y - cy;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          const f = ep * 14;
          p.vx += (dx / d) * f * 0.07;
          p.vy += (dy / d) * f * 0.07;
          p.vx *= 0.97;
          p.vy *= 0.97;
        } else {
          // ── Idle: flow field ──
          const angle = flowAngle(p.x, p.y);
          p.vx += Math.cos(angle) * 0.038;
          p.vy += Math.sin(angle) * 0.038;

          if (active) {
            const dx = p.x - mx;
            const dy = p.y - my;
            const d = Math.sqrt(dx * dx + dy * dy);

            // Vortex (circular force) — the magic
            if (d < 220 && d > 0) {
              const inf = (1 - d / 220) * (1 - d / 220);
              p.vx += (-dy / d) * inf * 0.3;
              p.vy += (dx / d) * inf * 0.3;
              // gentle push away
              p.vx -= (dx / d) * inf * 0.06;
              p.vy -= (dy / d) * inf * 0.06;
            }

            // Velocity splash — fast cursor launches nearby particles
            if (mspd > 4 && d < 90) {
              const splash = ((1 - d / 90) * mspd) * 0.05;
              p.vx += mvx * splash;
              p.vy += mvy * splash;
            }
          }

          p.vx *= 0.93;
          p.vy *= 0.93;
        }

        // Speed cap
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const cap = ep > 0 ? 22 : 3.5;
        if (spd > cap) { p.vx = (p.vx / spd) * cap; p.vy = (p.vy / spd) * cap; }

        p.x += p.vx;
        p.y += p.vy;

        // Screen wrap when idle
        if (ep === 0) {
          if (p.x < -20) p.x = cssW + 20;
          if (p.x > cssW + 20) p.x = -20;
          if (p.y < -20) p.y = cssH + 20;
          if (p.y > cssH + 20) p.y = -20;
        }

        if (p.x < -60 || p.x > cssW + 60 || p.y < -60 || p.y > cssH + 60) continue;

        const alpha = p.alpha * (1 - ep * 0.9);
        const color = p.isRed
          ? `rgba(217,52,28,${alpha})`
          : `rgba(245,241,234,${alpha})`;

        // Near-cursor: draw line trail for velocity blur effect
        const dCursor = Math.sqrt((p.x - mx) ** 2 + (p.y - my) ** 2);
        if (active && dCursor < 180 && (Math.abs(p.vx) + Math.abs(p.vy)) > 1) {
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = color;
          ctx.lineWidth = p.r * 0.9;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }

      if (ep < 1) frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const enter = useCallback(() => {
    if (enteringRef.current) return;
    enteringRef.current = true;
    audioRef.current?.play().catch(() => {});
    setEntering(true);
    window.setTimeout(() => setGateOpen(false), 820);
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {}); else a.pause();
  };

  return (
    <>
      {gateOpen && (
        <div
          className="fixed inset-0 z-[100] overflow-hidden"
          onClick={enter}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") enter(); }}
          onMouseMove={(e) => {
            const prev = mouseRef.current;
            mouseRef.current = {
              x: e.clientX, y: e.clientY,
              vx: e.clientX - prev.x,
              vy: e.clientY - prev.y,
              active: true,
            };
          }}
          onMouseLeave={() => {
            mouseRef.current = { ...mouseRef.current, vx: 0, vy: 0, active: false };
          }}
          style={{
            cursor: "none",
            background: "#050505",
            clipPath: entering ? "circle(0% at 50% 50%)" : "circle(150% at 50% 50%)",
            transition: entering ? "clip-path 800ms cubic-bezier(0.76,0,0.24,1)" : "none",
            pointerEvents: entering ? "none" : "auto",
          }}
        >
          <canvas ref={canvasRef} className="absolute inset-0" />

          {/* Top metadata */}
          <div className="absolute left-[6vw] right-[6vw] top-[6vh] z-10 flex items-start justify-between pointer-events-none select-none">
            <div className="mono-tag text-paper/36 leading-relaxed" style={{ fontSize: "11px" }}>
              origin protocol<br />AI HOPE FIELD
            </div>
            <div className="mono-tag text-right text-paper/30 leading-relaxed" style={{ fontSize: "11px" }}>
              2026.05<br />wild growth
            </div>
          </div>

          {/* Center title — fades/scales out on entry */}
          <div
            className="absolute left-1/2 top-1/2 z-10 text-center pointer-events-none select-none"
            style={{
              transform: `translate(-50%, -50%) scale(${entering ? 1.06 : 1})`,
              opacity: entering ? 0 : 1,
              transition: entering ? "opacity 280ms ease, transform 280ms ease" : "none",
            }}
          >
            <div className="mb-9 flex items-center justify-center gap-5">
              <span className="h-px w-10" style={{ background: "rgba(217,52,28,0.45)" }} />
              <span className="mono-tag text-red" style={{ fontSize: "10px", letterSpacing: "0.42em" }}>
                before the origin
              </span>
              <span className="h-px w-10" style={{ background: "rgba(217,52,28,0.45)" }} />
            </div>
            <div
              className="serif text-paper"
              style={{ fontSize: "clamp(68px, 10vw, 152px)", lineHeight: 0.88 }}
            >
              AI时代的
              <br />
              <span className="text-red">野蛮生长</span>
            </div>
          </div>

          {/* Bottom hint */}
          <div
            className="absolute bottom-[7vh] left-1/2 -translate-x-1/2 z-10 pointer-events-none select-none"
            style={{ opacity: entering ? 0 : 1, transition: entering ? "opacity 180ms ease" : "none" }}
          >
            <div className="mono-tag text-paper/32" style={{ fontSize: "10px", letterSpacing: "0.32em" }}>
              点击任意位置进入
            </div>
          </div>

          {/* Custom cursor */}
          <GateCursor mouseRef={mouseRef} />
        </div>
      )}

      {/* ── Adaptive music toggle (mix-blend-mode: difference) ── */}
      {!gateOpen && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "暂停背景音乐" : "播放背景音乐"}
          title={playing ? "暂停" : "播放"}
          className="fixed bottom-6 right-6 z-[60] w-10 h-10 flex items-center justify-center"
          style={{ mixBlendMode: "difference" }}
        >
          <div className="flex items-end gap-[3px] h-4">
            <Bar playing={playing} delay="0ms" h={8} />
            <Bar playing={playing} delay="120ms" h={14} />
            <Bar playing={playing} delay="240ms" h={10} />
          </div>
          <style>{`@keyframes mt-bar{0%,100%{transform:scaleY(0.3)}50%{transform:scaleY(1)}}`}</style>
        </button>
      )}
    </>
  );
}

// ── Custom cursor for the splash gate ─────────────────────────────────
function GateCursor({
  mouseRef,
}: {
  mouseRef: React.RefObject<{ x: number; y: number; vx: number; vy: number; active: boolean }>;
}) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId: number;
    let rx = 0, ry = 0; // ring lags behind dot

    const tick = () => {
      const { x, y, active } = mouseRef.current;
      if (!active) { frameId = requestAnimationFrame(tick); return; }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
        dotRef.current.style.opacity = "1";
      }
      rx += (x - rx) * 0.12;
      ry += (y - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
        ringRef.current.style.opacity = "1";
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [mouseRef]);

  return (
    <>
      {/* dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[110] w-[6px] h-[6px] rounded-full bg-paper"
        style={{ opacity: 0, willChange: "transform" }}
      />
      {/* lagging ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[110] w-9 h-9 rounded-full border border-paper/30"
        style={{ opacity: 0, willChange: "transform" }}
      />
    </>
  );
}

function Bar({ playing, delay, h }: { playing: boolean; delay: string; h: number }) {
  return (
    <span
      className="block w-[3px] bg-white origin-bottom"
      style={{
        height: `${h}px`,
        transform: playing ? undefined : "scaleY(0.3)",
        animation: playing ? `mt-bar 0.9s ease-in-out infinite ${delay}` : "none",
        transition: "transform 0.2s",
      }}
    />
  );
}
