"use client";

import { useRef, type ReactNode } from "react";

/**
 * 3D tilt card with parallax glare. Wrap any image/card to make it
 * react to the cursor. Inner transform doesn't fight parent GSAP
 * because we mutate a child div, not the wrapper.
 */
export default function TiltCard({
  children,
  className = "",
  maxTilt = 10,
  scale = 1.02,
  glare = true,
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  glare?: boolean;
  dark?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const glareEl = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = wrap.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;  // 0..1
    const py = (e.clientY - rect.top) / rect.height;  // 0..1
    const dx = px - 0.5;
    const dy = py - 0.5;

    if (inner.current) {
      inner.current.style.transform =
        `perspective(1100px) rotateY(${dx * maxTilt * 2}deg) rotateX(${-dy * maxTilt * 2}deg) scale(${scale})`;
    }
    if (glare && glareEl.current) {
      glareEl.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, ${
        dark ? "rgba(245,241,234,0.22)" : "rgba(245,241,234,0.42)"
      }, transparent 55%)`;
      glareEl.current.style.opacity = "1";
    }
  };

  const onLeave = () => {
    if (inner.current) {
      inner.current.style.transform = "perspective(1100px) rotateY(0deg) rotateX(0deg) scale(1)";
    }
    if (glareEl.current) glareEl.current.style.opacity = "0";
  };

  return (
    <div
      ref={wrap}
      className={className}
      style={{ perspective: 1100 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div
        ref={inner}
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 380ms cubic-bezier(0.16,1,0.3,1)",
          willChange: "transform",
        }}
      >
        {children}
        {glare && (
          <div
            ref={glareEl}
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: 0,
              transition: "opacity 260ms ease",
              mixBlendMode: dark ? "screen" : "overlay",
            }}
          />
        )}
      </div>
    </div>
  );
}
