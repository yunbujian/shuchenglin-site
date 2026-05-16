"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell } from "./_lib";

export default function SceneBridge() {
  const trigger = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLDivElement>(null);
  const line2 = useRef<HTMLDivElement>(null);
  const wallL = useRef<HTMLDivElement>(null);
  const wallR = useRef<HTMLDivElement>(null);
  const seam = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);

      gsap.set([line1.current, line2.current], { opacity: 0, y: 24 });
      gsap.set(wallL.current, { scaleY: 0, transformOrigin: "bottom" });
      gsap.set(wallR.current, { scaleY: 0, transformOrigin: "bottom" });
      gsap.set(seam.current, { opacity: 0, scaleY: 0, transformOrigin: "top" });

      tl.to(line1.current, { opacity: 1, y: 0, duration: 0.12 }, 0.08);
      tl.to(wallL.current, { scaleY: 1, duration: 0.16, ease: "power3.out" }, 0.3);
      tl.to(line1.current, { opacity: 0, y: -18, duration: 0.08 }, 0.46);
      tl.to(line2.current, { opacity: 1, y: 0, duration: 0.12 }, 0.56);
      tl.to(wallR.current, { scaleY: 1, duration: 0.16, ease: "power3.out" }, 0.68);
      tl.to(seam.current, { opacity: 1, scaleY: 1, duration: 0.1 }, 0.84);
    }, trigger);
    return () => ctx.revert();
  }, []);

  return (
    <SceneShell id="scene-bridge" heightVh={260} triggerRef={trigger} bgClass="bg-paper-deep">
      <div className="relative w-full h-full overflow-hidden">
        <div
          ref={line1}
          className="absolute left-[10vw] top-1/2 -translate-y-1/2 serif text-ink leading-[1.25]"
          style={{ fontSize: "min(64px, 5.4vw)" }}
        >
          前进之路
          <br />
          很快遇到<span className="text-red">挫折</span>。
        </div>

        <div
          ref={line2}
          className="absolute right-[10vw] top-1/2 -translate-y-1/2 serif text-ink text-right leading-[1.25]"
          style={{ fontSize: "min(64px, 5.4vw)" }}
        >
          两堵墙
          <br />
          挡住了去路。
        </div>

        <div
          ref={wallL}
          className="absolute left-[6vw] bottom-0 w-[36vw] h-[64vh] bg-ink"
        />
        <div
          ref={wallR}
          className="absolute right-[6vw] bottom-0 w-[36vw] h-[56vh] bg-ink"
        />
        <div
          ref={seam}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 w-[2px] h-[38vh]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(217,52,28,0.7), transparent)",
          }}
        />
      </div>
    </SceneShell>
  );
}
