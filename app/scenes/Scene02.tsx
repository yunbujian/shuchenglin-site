"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell } from "./_lib";

const LINES: string[] = [
  "这句话，",
  "变成了那一周每天十个小时的开始。",
];

export default function Scene02() {
  const trigger = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);
      gsap.set(textRef.current, { color: "rgba(26,26,26,0.4)" });
      tl.to(textRef.current, { color: "rgba(26,26,26,1)", duration: 1 }, 0);
    }, trigger);
    return () => ctx.revert();
  }, []);

  // Magnetic chars — each character repels from cursor with falloff.
  useEffect(() => {
    const RADIUS = 130;
    const STRENGTH = 38;

    const onMove = (e: PointerEvent) => {
      const mx = e.clientX;
      const my = e.clientY;
      for (const el of charRefs.current) {
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - mx;
        const dy = cy - my;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < RADIUS) {
          const f = (1 - d / RADIUS) ** 2;
          const tx = (dx / Math.max(d, 1)) * f * STRENGTH;
          const ty = (dy / Math.max(d, 1)) * f * STRENGTH;
          el.style.transform = `translate(${tx}px, ${ty}px) scale(${1 + f * 0.18})`;
          el.style.color = `rgba(217, 52, 28, ${0.4 + f * 0.6})`;
          el.style.textShadow = `0 0 ${f * 18}px rgba(217,52,28,${f * 0.5})`;
        } else {
          el.style.transform = "";
          el.style.color = "";
          el.style.textShadow = "";
        }
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  let idx = 0;
  return (
    <SceneShell id="scene-02" heightVh={140} triggerRef={trigger}>
      <div className="relative w-full h-full flex items-center justify-center">
        <div
          ref={textRef}
          className="serif text-center leading-[1.6] select-none"
          style={{ fontSize: "clamp(26px, 6vw, 48px)" }}
        >
          {LINES.map((line, li) => (
            <div key={li}>
              {Array.from(line).map((ch) => {
                const myIdx = idx++;
                return (
                  <span
                    key={myIdx}
                    ref={(el) => {
                      charRefs.current[myIdx] = el;
                    }}
                    className="inline-block"
                    style={{
                      transition:
                        "transform 380ms cubic-bezier(0.16,1,0.3,1), color 320ms ease, text-shadow 320ms ease",
                      willChange: "transform",
                    }}
                  >
                    {ch === " " ? " " : ch}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div
          className="mouse-hint pointer-events-none absolute bottom-[12vh] left-1/2 -translate-x-1/2 mono-tag text-ink/35"
          style={{ fontSize: "10px", letterSpacing: "0.32em" }}
        >
          移动鼠标 · 让文字感受重量
        </div>
      </div>
    </SceneShell>
  );
}
