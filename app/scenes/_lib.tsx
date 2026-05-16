"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SCROLL_SPEED_FACTOR = 0.78;

/**
 * Create a scroll-driven, scrubbed timeline for a scene.
 * Timeline duration is 1, so timeline positions are 0..1 = scene start..end.
 */
export function makeSceneTimeline(trigger: HTMLElement): gsap.core.Timeline {
  return gsap.timeline({
    scrollTrigger: {
      trigger,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.65,
    },
    defaults: { ease: "none", duration: 0.0001 },
  });
}

export function ChapterId({
  numeral,
  zh,
  en,
  className = "",
}: {
  numeral: string;
  zh: string;
  en: string;
  className?: string;
}) {
  // Slim top-left tag with hairline rule. No giant decorative numeral.
  return (
    <div
      className={
        "absolute left-[6vw] top-[6vh] flex items-center gap-3 md:gap-4 pointer-events-none " +
        className
      }
    >
      <span className="serif text-red text-lg md:text-2xl leading-none">{numeral}</span>
      <span className="w-8 md:w-12 h-px bg-ink/40" />
      <span className="flex items-baseline gap-1 md:gap-2">
        <span className="serif text-ink text-base md:text-xl tracking-wide">{zh}</span>
        <span className="mono-tag text-ink/70 hidden sm:inline">{en}</span>
      </span>
    </div>
  );
}

/** Wrap a scene: outer trigger (vh height) + sticky inner viewport. */
export function SceneShell({
  id,
  heightVh,
  triggerRef,
  className = "",
  bgClass = "bg-paper",
  children,
}: {
  id: string;
  heightVh: number;
  triggerRef: React.RefObject<HTMLDivElement | null>;
  className?: string;
  bgClass?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      ref={triggerRef}
      style={{ height: `${Math.round(heightVh * SCROLL_SPEED_FACTOR)}vh` }}
      className={"relative w-full " + bgClass}
    >
      <div
        className={
          "sticky top-0 h-screen w-full overflow-hidden " + className
        }
      >
        {children}
      </div>
    </section>
  );
}
