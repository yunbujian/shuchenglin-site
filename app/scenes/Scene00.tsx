"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell } from "./_lib";

export default function Scene00() {
  const trigger = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  // Canvas 万线汇流 — 自动播放，不依赖 scroll
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const TOTAL = 110;
    interface Line {
      startX: number;
      startY: number;
      progress: number;
      speed: number;
      isRed: boolean;
      width: number;
    }

    const makeLines = (): Line[] =>
      Array.from({ length: TOTAL }, () => {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.hypot(canvas.width, canvas.height) * (0.52 + Math.random() * 0.52);
        return {
          startX: canvas.width / 2 + Math.cos(angle) * dist,
          startY: canvas.height / 2 + Math.sin(angle) * dist,
          progress: Math.random() * 0.22,
          speed: 0.005 + Math.random() * 0.007,
          isRed: Math.random() < 0.2,
          width: 0.4 + Math.random() * 1.0,
        };
      });

    const lines = makeLines();
    let phase = 0;
    let burstP = 0;
    let frameId: number;

    // init to black
    ctx.fillStyle = "#0b0b0b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const draw = () => {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // trail fade
      ctx.fillStyle = "rgba(11,11,11,0.2)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (phase === 0) {
        let allArrived = true;
        lines.forEach((line) => {
          line.progress = Math.min(line.progress + line.speed, 1);
          if (line.progress < 1) allArrived = false;

          const t = line.progress;
          const curX = line.startX + (cx - line.startX) * t;
          const curY = line.startY + (cy - line.startY) * t;
          const tailT = Math.max(0, t - 0.13);
          const tailX = line.startX + (cx - line.startX) * tailT;
          const tailY = line.startY + (cy - line.startY) * tailT;

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(curX, curY);
          ctx.strokeStyle = line.isRed
            ? `rgba(217,52,28,${0.4 + t * 0.55})`
            : `rgba(245,241,234,${0.1 + t * 0.42})`;
          ctx.lineWidth = line.width * (0.3 + t * 0.9);
          ctx.stroke();
        });
        if (allArrived) phase = 1;
      } else if (phase === 1) {
        burstP = Math.min(burstP + 0.032, 1);
        const maxR = Math.hypot(canvas.width, canvas.height) * 0.72;
        const r = burstP * maxR;
        const alpha = 1 - burstP;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(r, 1));
        g.addColorStop(0, `rgba(217,52,28,${alpha * 0.95})`);
        g.addColorStop(0.22, `rgba(245,241,234,${alpha * 0.6})`);
        g.addColorStop(1, "rgba(11,11,11,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        if (burstP >= 1) phase = 2;
      } else {
        // gentle dim toward black
        ctx.fillStyle = "rgba(11,11,11,0.035)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);

    // After burst, show 2026 text
    const t1 = setTimeout(() => {
      gsap.to(yearRef.current, { opacity: 1, y: 0, duration: 0.72, ease: "power2.out" });
    }, 2700);
    const t2 = setTimeout(() => {
      gsap.to(hintRef.current, { opacity: 0.7, duration: 0.5 });
    }, 3500);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Scroll-driven: title + bg transition
  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      gsap.set(yearRef.current, { opacity: 0, y: 22 });
      gsap.set(logoRef.current, { opacity: 0 });
      gsap.set(titleRef.current, { opacity: 0, y: 38 });
      gsap.set(hintRef.current, { opacity: 0 });

      const tl = makeSceneTimeline(trigger.current!);

      tl.to(hintRef.current, { opacity: 0, duration: 0.06 }, 0.03);
      tl.to(yearRef.current, { opacity: 0, y: -20, duration: 0.09 }, 0.12);
      tl.to(logoRef.current, { opacity: 1, duration: 0.1 }, 0.18);
      tl.to(titleRef.current, { opacity: 1, y: 0, duration: 0.28 }, 0.23);
      // canvas fade + bg transition to paper (衔接 Scene01)
      tl.to(canvasRef.current, { opacity: 0, duration: 0.18 }, 0.7);
      tl.to(bgRef.current, { backgroundColor: "#f5f1ea", duration: 0.22 }, 0.74);
      tl.to(titleRef.current, { opacity: 0, y: -20, duration: 0.1 }, 0.84);
      tl.to(logoRef.current, { opacity: 0, duration: 0.08 }, 0.9);
    }, trigger);
    return () => ctx.revert();
  }, []);

  return (
    <SceneShell id="scene-00" heightVh={240} triggerRef={trigger} bgClass="bg-ink">
      <div
        ref={bgRef}
        className="relative w-full h-full overflow-hidden"
        style={{ backgroundColor: "#0b0b0b" }}
      >
        {/* Canvas — 万线汇流 */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* 2026 / IP 训练营 — 爆发后出现 */}
        <div
          ref={yearRef}
          className="absolute left-1/2 top-[28vh] -translate-x-1/2 flex flex-col items-center pointer-events-none text-center z-10"
        >
          <div
            className="serif leading-none text-paper"
            style={{ fontSize: "clamp(60px, 14vw, 130px)" }}
          >
            2026
          </div>
          <div className="mt-4 flex items-center gap-4">
            <span className="h-px w-16 bg-red/70" />
            <span
              className="mono-tag text-red"
              style={{ fontSize: "15px", letterSpacing: "0.36em" }}
            >
              IP 训练营
            </span>
            <span className="h-px w-16 bg-red/70" />
          </div>
        </div>

        {/* 主标题 — scroll 驱动浮现 */}
        <div
          ref={titleRef}
          className="absolute z-20 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 serif text-paper text-center leading-[1.08]"
          style={{ fontSize: "clamp(50px, 12vw, 112px)" }}
        >
          一条 AI
          <br />
          <span className="text-red">野蛮生长</span>之路
        </div>

        {/* corner logo */}
        <div
          ref={logoRef}
          className="absolute top-6 left-8 flex items-baseline gap-2 text-paper z-20"
        >
          <span className="serif" style={{ fontSize: "26px" }}>2026</span>
          <span className="mono-tag text-red">IP 训练营</span>
        </div>

        {/* scroll hint */}
        <div
          ref={hintRef}
          className="absolute z-30 bottom-[7vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none"
        >
          <div className="mono-tag text-paper/45">向下滚动</div>
          <div
            className="h-12 w-px"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(217,52,28,0.65), transparent)",
              animation: "s00hint 1.6s ease-in-out infinite",
            }}
          />
        </div>
        <style>{`
          @keyframes s00hint {
            0%, 100% { transform: translateY(-4px); opacity: 0.4; }
            50% { transform: translateY(8px); opacity: 1; }
          }
        `}</style>
      </div>
    </SceneShell>
  );
}
