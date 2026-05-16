"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell, ChapterId } from "./_lib";
import ImageSlot from "../components/ImageSlot";
import TiltCard from "../components/TiltCard";

export default function Scene01() {
  const trigger = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLDivElement>(null);
  const textWrap = useRef<HTMLDivElement>(null);
  const p1 = useRef<HTMLDivElement>(null);
  const p2 = useRef<HTMLDivElement>(null);
  const p3 = useRef<HTMLDivElement>(null);
  const p4 = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);
      gsap.set(chapterRef.current, { opacity: 0 });
      tl.to(chapterRef.current, { opacity: 1, duration: 0.1 }, 0);

      const setHidden = (el: HTMLElement | null) =>
        gsap.set(el, { opacity: 0, y: 20 });
      setHidden(p1.current);
      setHidden(p2.current);
      setHidden(p3.current);
      setHidden(p4.current);

      tl.to(p1.current, { opacity: 1, y: 0, duration: 0.12 }, 0.08);

      // 34-62%: hold the opening line first, then let the posters take the stage.
      gsap.set(posterRef.current, { opacity: 0, y: 60, scale: 0.96 });
      gsap.set(metaRef.current, { opacity: 0, y: 30 });
      tl.to(p1.current, { opacity: 0, y: -18, duration: 0.08 }, 0.32);
      tl.to(
        posterRef.current,
        { opacity: 1, y: 0, scale: 1, duration: 0.14, ease: "power2.out" },
        0.34,
      );
      tl.to(metaRef.current, { opacity: 1, y: 0, duration: 0.1 }, 0.42);
      tl.to([posterRef.current, metaRef.current], { opacity: 0, y: -28, duration: 0.1 }, 0.62);

      // 68-100%: return to the seed sentence and let the rest of the chapter land.
      tl.to(p2.current, { opacity: 1, y: 0, duration: 0.1 }, 0.68);
      tl.to(p3.current, { opacity: 1, y: 0, duration: 0.14 }, 0.78);
      tl.to(p4.current, { opacity: 1, y: 0, duration: 0.08 }, 0.94);
    }, trigger);
    return () => ctx.revert();
  }, []);

  return (
    <SceneShell id="scene-01" heightVh={420} triggerRef={trigger}>
      <div className="relative w-full h-full">
        <div ref={chapterRef}>
          <ChapterId numeral="Ⅰ." zh="起点" en="The Beginning" />
        </div>

        {/* paragraphs */}
        <div
          ref={textWrap}
          className="absolute left-[5vw] top-1/2 -translate-y-1/2 max-w-[90vw] space-y-8 md:left-[10vw] md:max-w-[60vw]"
        >
          <div ref={p1} className="serif text-ink text-2xl leading-relaxed">
            我的 AI 之路，从一张观点海报开始。
            <br />
            我把树林的话做成了观点海报，发给了他
          </div>
          <div ref={p2} className="serif text-ink/70 text-xl leading-relaxed">
            树林看完之后说了一句话——
          </div>
          <div
            ref={p3}
            className="serif text-ink relative pl-6 leading-[1.5]"
            style={{ fontSize: "clamp(22px, 4.5vw, 40px)" }}
          >
            <span className="absolute left-0 top-1 bottom-1 w-1 bg-red" />
            「几张图没有那么重要，
            <br />
            能不能做一个系统的东西，
            <br />
            把所有的观点整理起来。」
          </div>
          <div ref={p4} className="serif text-ink/80 text-xl leading-relaxed">
            这句话像一颗种子。
            <br />
            不同形式载体的价值相差巨大。
          </div>
        </div>

        {/* posters — shown immediately after the first line, then exit before the quote */}
        <div
          ref={posterRef}
          className="absolute left-1/2 top-[12vh] bottom-[12vh] w-[92vw] md:w-[76vw] -translate-x-1/2 grid grid-cols-3 gap-2 md:gap-4"
          style={{ willChange: "transform" }}
        >
          {[
            { src: "/works/poster-01.png", label: "观点海报 1" },
            { src: "/works/poster-02.png", label: "观点海报 2" },
            { src: "/works/poster-03.png", label: "观点海报 3" },
          ].map((p) => (
            <TiltCard
              key={p.src}
              className="bg-paper-deep/50 p-2 shadow-sm"
              maxTilt={9}
              scale={1.04}
            >
              <div className="flex h-full w-full items-center justify-center overflow-hidden">
                <ImageSlot slot={p.src} src={p.src} label={p.label} fit="contain" />
              </div>
            </TiltCard>
          ))}
        </div>

        {/* meta — right 40% */}
        <div
          ref={metaRef}
          className="absolute right-[6vw] bottom-[8vh] max-w-[32vw] mono-tag text-ink space-y-3 text-right max-md:hidden"
        >
          <div>Work · 001</div>
          <div>Tools · GPT Image</div>
          <div>Date · 五一前</div>
          <div className="pt-3 text-red">Status · Shipped</div>
        </div>
      </div>
    </SceneShell>
  );
}
