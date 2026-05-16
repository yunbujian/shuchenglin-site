"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell } from "./_lib";
import ImageSlot from "../components/ImageSlot";
import TiltCard from "../components/TiltCard";

export default function Scene07() {
  const trigger = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const awaken = useRef<HTMLDivElement>(null);
  const cardL = useRef<HTMLDivElement>(null);
  const cardR = useRef<HTMLDivElement>(null);
  const closer = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);
      gsap.set(intro.current, { opacity: 0, y: 30 });
      gsap.set(awaken.current, { opacity: 0, y: 28 });
      gsap.set(cardL.current, { opacity: 0, x: -120 });
      gsap.set(cardR.current, { opacity: 0, x: 120 });
      gsap.set(closer.current, { opacity: 0, y: 18 });

      tl.to(intro.current, { opacity: 1, y: 0, duration: 0.08 }, 0.04);
      tl.to(intro.current, { opacity: 0, y: -20, duration: 0.06 }, 0.3);

      // Tools come before the abstract conclusion, so the idea feels earned.
      tl.to(cardL.current, { opacity: 1, x: 0, duration: 0.1 }, 0.38);
      tl.to(cardR.current, { opacity: 1, x: 0, duration: 0.1 }, 0.5);
      tl.to(closer.current, { opacity: 1, y: 0, duration: 0.08 }, 0.7);

      tl.to(
        [cardL.current, cardR.current, closer.current],
        { opacity: 0, y: -24, duration: 0.08 },
        0.8,
      );
      tl.to(awaken.current, { opacity: 1, y: 0, duration: 0.1 }, 0.88);
    }, trigger);
    return () => ctx.revert();
  }, []);

  return (
    <SceneShell id="scene-07" heightVh={560} triggerRef={trigger}>
      <div className="relative w-full h-full">
        {/* intro — reframed for new "before web-making" position */}
        <div
          ref={intro}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center px-[8vw]"
        >
          <div
            className="serif text-ink leading-[1.3]"
            style={{ fontSize: "clamp(32px, 7.5vw, 64px)" }}
          >
            在做大东西之前，
            <br />
            我先给自己造了
            <br />
            两个<span className="text-red">趁手工具</span>。
          </div>
          <div className="mono-tag text-ink/70 mt-8">
            ——— 觉醒的起点
          </div>
        </div>

        {/* awakening — visual emphasis */}
        <div
          ref={awaken}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[80vw] text-center"
        >
          <div
            className="serif text-ink leading-[1.25]"
            style={{ fontSize: "clamp(44px, 10vw, 96px)" }}
          >
            在 AI 时代，
            <br />
            <span className="text-red">「想象力」</span>
            可以直接变成
            <span className="text-red">「创造力」</span>。
          </div>
        </div>

        {/* tool cards */}
        <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10 px-[5vw] overflow-y-auto md:overflow-visible"
          style={{ paddingTop: "8vh", paddingBottom: "8vh" }}
        >
          <ToolCard
            refEl={cardL}
            no="01"
            title="历史剪贴板"
            tagline={
              <>
                复制过的内容
                <br />
                随时找回。
              </>
            }
            origin={
              <>
                每天复制、粘贴、再查找，
                <br />
                来回翻历史太慢。
                <br />
                我把这个小需求做成了工具。
              </>
            }
            src="/works/tool-clipboard.png"
          />
          <ToolCard
            refEl={cardR}
            no="02"
            title="AI 资讯简报"
            tagline={
              <>
                每天上午
                <br />
                自动整理一份热门信息。
              </>
            }
            origin={
              <>
                我想要的是一手信息，
                <br />
                不是转述之后的观点。
                <br />
                所以让 AI 先替我完成聚合。
              </>
            }
            src="/works/tool-briefing.png"
          />
        </div>

        {/* closer */}
        <div
          ref={closer}
          className="absolute left-1/2 bottom-[8vh] -translate-x-1/2 text-center"
        >
          <div
            className="serif text-ink leading-[1.4]"
            style={{ fontSize: "clamp(20px, 5vw, 36px)" }}
          >
            两个小工具之后，
            <br />
            我开始做一些<span className="text-red">服务大家</span>用的东西。
          </div>
        </div>
      </div>
    </SceneShell>
  );
}

function ToolCard({
  refEl,
  no,
  title,
  tagline,
  origin,
  src,
}: {
  refEl: React.RefObject<HTMLDivElement | null>;
  no: string;
  title: string;
  tagline: React.ReactNode;
  origin: React.ReactNode;
  src: string;
}) {
  return (
    <div
      ref={refEl}
      className="w-[88vw] md:w-[36vw] max-w-2xl flex gap-6 md:gap-8 items-stretch"
    >
      {/* left: image */}
      <TiltCard
        className="w-[44%] aspect-[3/4] bg-paper-deep/50 overflow-hidden"
        maxTilt={11}
        scale={1.05}
      >
        <div className="flex h-full w-full items-center justify-center">
          <ImageSlot slot={src.replace("/", "")} src={src} label={title} fit="contain" />
        </div>
      </TiltCard>

      {/* right: copy */}
      <div className="flex-1 flex flex-col">
        <div
          className="serif text-red leading-none mb-4"
          style={{ fontSize: "clamp(44px, 9vw, 96px)" }}
        >
          {no}
        </div>
        <div className="h-px bg-ink/30 mb-5" />
        <div
          className="serif text-ink leading-tight mb-3"
          style={{ fontSize: "clamp(20px, 5vw, 36px)" }}
        >
          {title}
        </div>
        <div className="text-ink/85 text-lg leading-[1.65] mb-6">
          {tagline}
        </div>
        <div className="mono-tag text-red mb-2">为什么造它</div>
        <div className="text-ink/80 text-sm leading-[1.9]">{origin}</div>
      </div>
    </div>
  );
}
