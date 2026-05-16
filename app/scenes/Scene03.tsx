"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell, ChapterId } from "./_lib";
import ImageSlot from "../components/ImageSlot";

export default function Scene03() {
  const trigger = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLDivElement>(null);
  const typewriter = useRef<HTMLDivElement>(null);
  const typewriterAnchor = useRef<HTMLDivElement>(null);
  const num1 = useRef<HTMLDivElement>(null);
  const num2 = useRef<HTMLDivElement>(null);
  const num3 = useRef<HTMLDivElement>(null);
  const numSide = useRef<HTMLDivElement>(null);
  const screen1 = useRef<HTMLDivElement>(null);
  const screen2 = useRef<HTMLDivElement>(null);
  const screen3 = useRef<HTMLDivElement>(null);
  const screenLabel = useRef<HTMLDivElement>(null);
  const screenCaption = useRef<HTMLDivElement>(null);
  const quoteBg = useRef<HTMLDivElement>(null);
  const quote = useRef<HTMLDivElement>(null);
  const workCard = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);

      gsap.set(chapterRef.current, { opacity: 0 });
      tl.to(chapterRef.current, { opacity: 1, duration: 0.08 }, 0);

      // 6-24%: opening line has time to be read before it anchors.
      gsap.set(typewriter.current, { opacity: 0, clipPath: "inset(0 100% 0 0)" });
      tl.to(typewriter.current, { opacity: 1, duration: 0.02 }, 0.06);
      tl.to(
        typewriter.current,
        { clipPath: "inset(0 0% 0 0)", duration: 0.1 },
        0.06,
      );
      gsap.set(typewriterAnchor.current, { opacity: 0 });
      tl.to(typewriter.current, { opacity: 0, y: -18, duration: 0.04 }, 0.22);
      tl.to(typewriterAnchor.current, { opacity: 1, duration: 0.04 }, 0.24);

      // 30-50%: three numbers cascade with a clear hold.
      [num1, num2, num3].forEach((r) =>
        gsap.set(r.current, { opacity: 0, y: 40, scale: 1 }),
      );
      gsap.set(numSide.current, { opacity: 0 });
      // num1 appears huge center
      tl.to(num1.current, { opacity: 1, y: 0, duration: 0.04 }, 0.3);
      // num1 shrinks/up, num2 appears
      tl.to(
        num1.current,
        { y: -120, scale: 0.55, duration: 0.05 },
        0.37,
      );
      tl.to(num2.current, { opacity: 1, y: 0, duration: 0.05 }, 0.37);
      // num2 shrinks, num3 appears
      tl.to(
        num2.current,
        { y: -60, scale: 0.55, duration: 0.05 },
        0.44,
      );
      tl.to(num3.current, { opacity: 1, y: 0, duration: 0.05 }, 0.44);
      tl.to(numSide.current, { opacity: 1, duration: 0.05 }, 0.47);

      // numbers exit before screens
      tl.to(
        [num1.current, num2.current, num3.current, numSide.current],
        { opacity: 0, duration: 0.03 },
        0.54,
      );

      // 56-80%: three iterations. Labels travel with each phone.
      // Keep x:0 so iOS Safari doesn't evict off-screen GPU textures.
      [screen1, screen2, screen3].forEach((r) =>
        gsap.set(r.current, { opacity: 0, x: 0, scale: 0.9 }),
      );
      gsap.set(screenLabel.current, { opacity: 0, y: 12 });
      gsap.set(screenCaption.current, { opacity: 0 });

      tl.to(screenLabel.current, { opacity: 1, y: 0, duration: 0.05 }, 0.56);

      // screen1 fades in center
      tl.to(screen1.current, { opacity: 1, scale: 1, duration: 0.05 }, 0.58);

      // screen1 -> left, screen2 fades in
      tl.to(screen1.current, { x: -330, scale: 0.68, duration: 0.05 }, 0.66);
      tl.to(screen2.current, { opacity: 1, scale: 1, duration: 0.05 }, 0.66);

      // screen2 -> middle-left, screen1 -> far-left, screen3 fades in
      tl.to(screen2.current, { x: -330, scale: 0.68, duration: 0.05 }, 0.74);
      tl.to(screen1.current, { x: -610, scale: 0.56, duration: 0.05 }, 0.74);
      tl.to(screen3.current, { opacity: 1, scale: 1, duration: 0.05 }, 0.74);

      // hold all three on screen
      tl.to(screenCaption.current, { opacity: 1, duration: 0.04 }, 0.79);
      gsap.set(workCard.current, { opacity: 0, y: 18 });
      tl.to(workCard.current, { opacity: 1, y: 0, duration: 0.04 }, 0.8);

      // 84-92%: inner quote
      gsap.set(quoteBg.current, { opacity: 0 });
      gsap.set(quote.current, { opacity: 0, y: 30 });
      tl.to(
        [
          screen1.current,
          screen2.current,
          screen3.current,
          screenLabel.current,
          screenCaption.current,
          workCard.current,
        ],
        { opacity: 0, duration: 0.03 },
        0.84,
      );
      tl.to(quoteBg.current, { opacity: 1, duration: 0.04 }, 0.84);
      tl.to(quote.current, { opacity: 1, y: 0, duration: 0.06 }, 0.86);

      tl.to(quote.current, { opacity: 0, duration: 0.025 }, 0.94);
      tl.to(quoteBg.current, { opacity: 0, duration: 0.025 }, 0.94);
    }, trigger);
    return () => ctx.revert();
  }, []);

  return (
    <SceneShell id="scene-03" heightVh={760} triggerRef={trigger}>
      <div className="relative w-full h-full">
        <div ref={chapterRef}>
          <ChapterId numeral="Ⅱ." zh="破局" en="Breaking In" />
        </div>

        {/* typewriter line, centered */}
        <div
          ref={typewriter}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 serif text-ink whitespace-nowrap"
          style={{ fontSize: "clamp(26px, 6vw, 48px)" }}
        >
          在这之前，我甚至完全没接触过编程。
        </div>
        {/* anchored small version */}
        <div ref={typewriterAnchor} className="absolute left-[6vw] top-[16vh]">
          <div className="mono-tag text-red mb-3">Before Coding</div>
          <div className="serif text-ink/75 text-2xl leading-snug">
            在这之前，
            <br />
            我甚至完全没接触过编程。
          </div>
        </div>

        {/* three big numbers stacked center */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
          <div
            ref={num1}
            className="serif text-ink leading-none"
            style={{ fontSize: "clamp(58px, 14vw, 160px)" }}
          >
            10 <span className="text-3xl align-middle">小时</span>
          </div>
          <div
            ref={num2}
            className="serif text-ink leading-none"
            style={{ fontSize: "clamp(58px, 14vw, 160px)" }}
          >
            ×7 <span className="text-3xl align-middle">天</span>
          </div>
          <div
            ref={num3}
            className="serif text-red leading-none"
            style={{ fontSize: "clamp(70px, 18vw, 200px)" }}
          >
            =70 <span className="text-3xl align-middle">小时</span>
          </div>
        </div>
        <div
          ref={numSide}
          className="absolute right-[8vw] top-1/2 -translate-y-1/2 serif text-ink/70 text-2xl leading-loose"
        >
          那一周，
          <br />
          我和 codex 反复对话、
          <br />
          反复修改。
        </div>

        {/* three phone stages — labels travel with each stage */}
        <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[240px] h-[500px]">
          <PhoneStage
            refEl={screen1}
            label="MVP"
            note="最小能跑"
            slot="works/forest-mvp.png"
            src="/works/forest-mvp.png"
          />
          <PhoneStage
            refEl={screen2}
            label="可用版"
            note="加了核心功能"
            slot="works/forest-usable.jpg"
            src="/works/forest-usable.jpg"
          />
          <PhoneStage
            refEl={screen3}
            label="美化版"
            note="UI 打磨后"
            slot="works/forest-polished.png"
            src="/works/forest-polished.png"
          />
        </div>
        <div
          ref={screenLabel}
          className="absolute left-[7vw] top-[18vh] mono-tag text-red"
        >
          Three iterations
        </div>
        <div
          ref={screenCaption}
          className="absolute left-1/2 -translate-x-1/2 bottom-[7vh] serif text-ink/80 text-2xl text-center leading-relaxed"
        >
          同一个东西，
          <br />
          在三次版本里慢慢长出来。
        </div>

        {/* inner quote */}
        <div
          ref={quoteBg}
          className="absolute inset-0"
          style={{ background: "var(--c-paper-deep)" }}
        />
        <div
          ref={quote}
          className="absolute left-1/2 top-1/2 max-w-[78vw] -translate-x-1/2 -translate-y-1/2 text-center"
        >
          <div
            className="serif text-ink leading-[1.12]"
            style={{ fontSize: "clamp(40px, 9vw, 88px)" }}
          >
            自然语言，
            <br />
            是这一代人的
            <br />
            <span className="text-red">新编程语言。</span>
          </div>
          <div className="mt-10 text-ink/70 text-2xl leading-[1.8]">
            我不是先学会代码，
            <br />
            而是先学会把需求说清楚。
            <br />
            第一次把想法拆到能运行。
          </div>
        </div>

        {/* quiet annotation for the app display */}
        <div
          ref={workCard}
          className="absolute right-[7vw] top-[18vh] w-[24vw] border-l border-ink/20 pl-5 text-ink/75 max-md:hidden"
        >
          <div className="mono-tag text-red mb-3">Work · 002</div>
          <div className="serif text-ink text-4xl leading-none mb-4">林深有径</div>
          <div className="serif text-ink/85 text-3xl leading-tight">
            从 0 行代码
            <br />
            到一个能用的小程序
          </div>
          <div className="mt-4 text-sm leading-[1.8] text-ink/55">
            21 天里的前 7 天
            <br />
            自然语言 × Codex
          </div>
        </div>
      </div>
    </SceneShell>
  );
}

function PhoneStage({
  refEl,
  label,
  note,
  slot,
  src,
}: {
  refEl: React.RefObject<HTMLDivElement | null>;
  label: string;
  note: string;
  slot: string;
  src?: string;
}) {
  return (
    <div
      ref={refEl}
      className="absolute inset-x-0 top-0 flex flex-col items-center"
    >
      <div className="w-[200px] h-[392px] rounded-[26px] border-[6px] border-ink bg-paper-warm overflow-hidden flex items-center justify-center shadow-sm">
        <ImageSlot slot={slot} src={src} label={`林深有径 · ${label}`} fit="contain" />
      </div>
      <div className="mt-3 text-center">
        <div className="mono-tag text-red mb-1">{label}</div>
        <div className="serif text-ink text-xl leading-tight">{note}</div>
      </div>
    </div>
  );
}
