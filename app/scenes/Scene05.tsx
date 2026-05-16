"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell, ChapterId } from "./_lib";
import ImageSlot from "../components/ImageSlot";

const BIG_POSTERS = [
  "/works/shulin-big-1.png",
  "/works/shulin-big-2.png",
  "/works/shulin-big-3.png",
  "/works/shulin-big-4.png",
  "/works/shulin-big-5.png",
];

const BURST = [
  { src: "/works/burst-1.png", lines: ["树林把自己的", "照片开源"] },
  { src: "/works/burst-2.png", lines: ["奖励", "做得好的人"] },
  { src: "/works/burst-3.png", lines: ["一场做图大赛", "悄悄拉开帷幕"] },
  { src: "/works/burst-4.png", lines: ["第一小时", "第二小时", "第三小时"] },
  { src: "/works/burst-5-shulin.png", lines: ["树林哥"], compact: true },
  { src: "/works/burst-6-jiang.png", lines: ["姜哥"], compact: true },
  { src: "/works/burst-7-yixing.png", lines: ["易兴哥"], compact: true },
  { src: "/works/burst-8-qiuting.png", lines: ["邱婷姐"], compact: true },
];

export default function Scene05() {
  const trigger = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLDivElement>(null);
  const subId = useRef<HTMLDivElement>(null);
  const bg = useRef<HTMLDivElement>(null);

  const postCard = useRef<HTMLDivElement>(null);
  const postCopy = useRef<HTMLDivElement>(null);
  const chatPanel = useRef<HTMLDivElement>(null);
  const sweep = useRef<HTMLDivElement>(null);
  const excited = useRef<HTMLDivElement>(null);

  const posterBigWrap = useRef<HTMLDivElement>(null);
  const posterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posterCaption = useRef<HTMLDivElement>(null);
  const praised = useRef<HTMLDivElement>(null);

  const burstWrap = useRef<HTMLDivElement>(null);

  const soulWrap = useRef<HTMLDivElement>(null);
  const soul1 = useRef<HTMLDivElement>(null);
  const soul2 = useRef<HTMLDivElement>(null);
  const soul3 = useRef<HTMLDivElement>(null);
  const soulLine = useRef<HTMLDivElement>(null);
  const soul4 = useRef<HTMLDivElement>(null);

  const finaleWrap = useRef<HTMLDivElement>(null);
  const finaleLead = useRef<HTMLDivElement>(null);
  const finaleCreativity = useRef<HTMLDivElement>(null);
  const finaleBlindfold = useRef<HTMLDivElement>(null);
  const finaleImagination = useRef<HTMLDivElement>(null);
  const finaleVeil = useRef<HTMLDivElement>(null);
  const finaleMeta = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);

      // background warm during this whole frenzy scene
      gsap.set(bg.current, { backgroundColor: "#F5F1EA" });
      tl.to(bg.current, { backgroundColor: "#F5EBD6", duration: 0.15 }, 0);
      tl.to(bg.current, { backgroundColor: "#0B0B0B", duration: 0.08 }, 0.34);
      tl.to(bg.current, { backgroundColor: "#F5F1EA", duration: 0.08 }, 0.9);

      gsap.set(chapterRef.current, { opacity: 0 });
      gsap.set(subId.current, { opacity: 0 });
      tl.to(chapterRef.current, { opacity: 1, duration: 0.04 }, 0);
      tl.to(subId.current, { opacity: 1, duration: 0.04 }, 0.03);

      // First page: show the core post quickly, without an extra decorative sweep step.
      gsap.set(postCard.current, { opacity: 0, y: 48, scale: 0.96 });
      gsap.set(postCopy.current, { opacity: 0, y: 12 });
      gsap.set(chatPanel.current, { opacity: 0, y: 18, scale: 0.98 });
      gsap.set(sweep.current, { opacity: 0, scaleY: 0, transformOrigin: "bottom" });
      gsap.set(excited.current, { opacity: 0, y: 40, scale: 0.92, clipPath: "inset(0 0 100% 0)" });
      tl.to(postCard.current, { opacity: 1, y: 0, scale: 1, duration: 0.045 }, 0.035);
      tl.to(postCopy.current, { opacity: 1, y: 0, duration: 0.035 }, 0.055);
      tl.to(chatPanel.current, { opacity: 1, y: 0, scale: 1, duration: 0.04 }, 0.06);
      tl.to(postCard.current, { opacity: 0, y: -28, scale: 0.98, duration: 0.045 }, 0.2);
      tl.to(subId.current, { opacity: 0, y: -12, duration: 0.035 }, 0.2);
      tl.to(excited.current, { opacity: 1, y: 0, scale: 1, clipPath: "inset(0 0 0% 0)", duration: 0.055 }, 0.235);
      tl.to(excited.current, { opacity: 0, y: -34, scale: 1.04, duration: 0.05 }, 0.31);

      // 44-64%: cycle through 5 big posters with enough dwell.
      gsap.set(posterBigWrap.current, { opacity: 0 });
      gsap.set(posterCaption.current, { opacity: 0 });
      gsap.set(praised.current, { opacity: 0, scale: 0.86, y: 42 });

      posterRefs.current.forEach((el) => gsap.set(el, { opacity: 0 }));

      tl.to(
        [postCard.current, sweep.current],
        { opacity: 0, y: -24, duration: 0.05 },
        0.2,
      );
      tl.to(posterBigWrap.current, { opacity: 1, duration: 0.04 }, 0.35);

      const cycleStart = 0.36;
      const cycleEnd = 0.57;
      const slice = (cycleEnd - cycleStart) / BIG_POSTERS.length;
      posterRefs.current.forEach((el, i) => {
        const s = cycleStart + i * slice;
        tl.set(posterRefs.current, { opacity: 0 }, s);
        tl.set(el, { opacity: 1 }, s);
      });

      tl.to(posterCaption.current, { opacity: 1, duration: 0.04 }, 0.39);
      tl.to(
        [posterBigWrap.current, posterCaption.current],
        { opacity: 0, duration: 0.035 },
        0.585,
      );
      tl.to(praised.current, { opacity: 1, scale: 1, y: 0, duration: 0.045 }, 0.61);
      tl.to(praised.current, { opacity: 0, y: -44, scale: 1.02, duration: 0.055 }, 0.67);

      // Burst images start only after the text beat has fully cleared.
      gsap.set(burstWrap.current, { opacity: 0 });
      tl.to(burstWrap.current, { opacity: 1, duration: 0.025 }, 0.742);

      const burstItems = burstWrap.current?.querySelectorAll(".burst-item");
      if (burstItems) {
        const burstStart = 0.76;
        const burstEnd = 0.85;
        const each = (burstEnd - burstStart) / burstItems.length;
        burstItems.forEach((el, i) => {
          gsap.set(el, { opacity: 0 });
          const start = burstStart + i * each;
          tl.set(burstItems, { opacity: 0 }, start);
          tl.set(el, { opacity: 1 }, start);
        });
      }

      // Transition back to paper, then let the closing pages breathe separately.
      gsap.set(soulWrap.current, { opacity: 0 });
      gsap.set(soul1.current, { opacity: 0, y: 20 });
      gsap.set(soul2.current, { opacity: 0, y: 20 });
      gsap.set(soul3.current, { opacity: 0, y: 20 });
      gsap.set(soulLine.current, { opacity: 0, scaleX: 0 });
      gsap.set(soul4.current, { opacity: 0, y: 20 });

      tl.to(burstWrap.current, { opacity: 0, duration: 0.035 }, 0.852);
      tl.to(bg.current, { backgroundColor: "#F5F1EA", duration: 0.05 }, 0.864);
      tl.to(soulWrap.current, { opacity: 1, duration: 0.026 }, 0.878);
      tl.to(soul1.current, { opacity: 1, y: 0, duration: 0.018 }, 0.886);
      tl.to(soul2.current, { opacity: 1, y: 0, duration: 0.018 }, 0.9);
      tl.to(soul3.current, { opacity: 1, y: 0, duration: 0.018 }, 0.914);
      tl.to(soulLine.current, { opacity: 1, scaleX: 1, duration: 0.012 }, 0.926);
      tl.to(soulLine.current, { opacity: 0, duration: 0.012 }, 0.934);
      tl.to(soul4.current, { opacity: 1, y: 0, duration: 0.016 }, 0.936);

      // 96-100%: finale, revealed like a curtain lifting.
      gsap.set(finaleWrap.current, { opacity: 0 });
      gsap.set(finaleLead.current, { opacity: 0, y: 24 });
      gsap.set(finaleCreativity.current, {
        opacity: 0,
        y: 40,
        scale: 0.92,
        clipPath: "inset(0 0 100% 0)",
      });
      gsap.set(finaleBlindfold.current, { opacity: 0, y: 24 });
      gsap.set(finaleImagination.current, {
        opacity: 0,
        y: 28,
        scale: 0.96,
        clipPath: "inset(0 0 100% 0)",
      });
      gsap.set(finaleVeil.current, {
        opacity: 0,
        scaleX: 0.05,
        transformOrigin: "left",
      });
      gsap.set(finaleMeta.current, { opacity: 0 });
      tl.to(soulWrap.current, { opacity: 0, y: -18, duration: 0.018 }, 0.918);
      tl.to(finaleWrap.current, { opacity: 1, duration: 0.014 }, 0.932);
      tl.to(finaleLead.current, { opacity: 1, y: 0, duration: 0.018 }, 0.94);
      tl.to(
        finaleCreativity.current,
        { opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0 0 0)", duration: 0.024 },
        0.958,
      );
      tl.to(finaleBlindfold.current, { opacity: 1, y: 0, duration: 0.018 }, 0.978);
      tl.to(
        finaleVeil.current,
        { opacity: 1, scaleX: 1, duration: 0.012 },
        0.989,
      );
      tl.to(finaleVeil.current, { opacity: 0, duration: 0.012 }, 0.995);
      tl.to(
        finaleImagination.current,
        { opacity: 1, y: 0, scale: 1, clipPath: "inset(0 0 0% 0)", duration: 0.018 },
        0.997,
      );
      tl.to(finaleMeta.current, { opacity: 1, duration: 0.006 }, 0.999);
    }, trigger);
    return () => ctx.revert();
  }, []);

  return (
    <SceneShell id="scene-05" heightVh={1550} triggerRef={trigger}>
      <div ref={bg} className="relative w-full h-full">
        <div ref={chapterRef}>
          <ChapterId numeral="Ⅳ." zh="狂欢" en="The Frenzy" />
        </div>
        <div
          ref={subId}
          className="absolute left-[6vw] right-[6vw] bottom-[6vh] z-10 grid grid-cols-2 md:grid-cols-[1.2fr_1fr_1fr_1fr] items-end gap-4 md:gap-6 border-t border-ink/20 pt-4"
        >
          <div>
            <div className="mono-tag text-red mb-2">Frenzy Index</div>
            <div className="text-sm leading-relaxed text-ink/55">
              一条帖子之后，反馈从抽象变成了现场。
            </div>
          </div>
          <div>
            <div className="mono-tag text-ink/40 mb-2">time</div>
            <div className="serif text-ink text-4xl leading-none">3 天</div>
          </div>
          <div>
            <div className="mono-tag text-ink/40 mb-2">people</div>
            <div className="serif text-ink text-3xl leading-none">四个嘉宾</div>
          </div>
          <div>
            <div className="mono-tag text-ink/40 mb-2">works</div>
            <div className="serif text-ink text-3xl leading-none">上千张图</div>
          </div>
        </div>

        {/* post card */}
        <div
          ref={postCard}
          className="absolute left-[6vw] right-[6vw] top-[14vh] bottom-[17vh] grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] gap-[5vw] border-y border-ink/20 py-8"
        >
          <div ref={postCopy} className="flex flex-col justify-center">
            <div className="mono-tag text-red mb-6">即刻 · post / the gate opens</div>
            <div
              className="serif text-ink leading-[0.98]"
              style={{ fontSize: "clamp(38px, 9vw, 86px)" }}
            >
              那一天，
              <br />
              群里铺天盖地
              <br />
              <span className="text-red">出图</span>
            </div>
            <div className="mt-8 h-px w-24 bg-ink/24" />
            <div className="mt-8 max-w-[460px] text-ink/72 text-lg leading-[1.85]">
              用提示词指导 GPT 生成人物大字海报。群聊里的反馈忽然变得具体，不再只是一次做图尝试，而像一个可以被大家立刻使用、立刻回应的入口。
            </div>
          </div>
          <div
            ref={chatPanel}
            className="relative min-h-0 bg-ink p-5 shadow-[0_24px_80px_rgba(26,26,26,0.16)] max-md:hidden"
            data-cursor-theme="dark"
          >
            <div className="absolute left-5 top-5 z-10 mono-tag text-paper/55">evidence / chat</div>
            <div className="h-full overflow-hidden bg-ink/95 pt-8">
              <ImageSlot
                slot="works/frenzy-chat.png"
                src="/works/frenzy-chat.png"
                label="群聊里的聊天记录"
                fit="contain"
              />
            </div>
          </div>
        </div>
        <div
          ref={sweep}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[76vw] max-w-6xl h-[54vh]"
          style={{
            background:
              "linear-gradient(120deg, transparent, rgba(217,52,28,0.16), transparent)",
            mixBlendMode: "multiply",
          }}
        />
        <div
          ref={excited}
          className="absolute left-1/2 top-1/2 w-[82vw] -translate-x-1/2 -translate-y-1/2 text-center"
        >
          <div className="mono-tag text-red mb-6">the gate opens</div>
          <div
            className="serif text-ink leading-[0.96]"
            style={{ fontSize: "clamp(44px, 10.5vw, 104px)" }}
          >
            意外打开了
            <br />
            <span className="text-red">狂欢的大门</span>
          </div>
        </div>

        {/* 5 big posters cycle */}
        <div
          ref={posterBigWrap}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] md:w-[46vw] h-[70vh] bg-ink shadow-[0_0_0_1px_rgba(245,241,234,0.16)]"
          data-cursor-theme="dark"
        >
          {BIG_POSTERS.map((src, i) => (
            <div
              key={src}
              ref={(el) => {
                posterRefs.current[i] = el;
              }}
              className="absolute inset-0 overflow-hidden bg-ink"
            >
              <ImageSlot
                slot={src.replace("/", "")}
                src={src}
                label={`树林大字海报 ${i + 1}`}
                dark
              />
            </div>
          ))}
        </div>
        <div
          ref={posterCaption}
          className="absolute left-1/2 -translate-x-1/2 bottom-[13vh] serif text-paper/80 text-xl text-center"
        >
          那天我用它做了树林哥的大字海报。
        </div>
        <div
          ref={praised}
          className="absolute left-1/2 top-1/2 z-20 w-[84vw] -translate-x-1/2 -translate-y-1/2 serif text-red text-center leading-[0.95]"
          style={{ fontSize: "clamp(44px, 11vw, 104px)" }}
        >
          门开之后，
          <br />
          <span className="text-paper">一切开始加速。</span>
        </div>

        {/* burst — 8 frames */}
        <div ref={burstWrap} className="absolute inset-0">
          {BURST.map((item, i) => (
            <div
              key={i}
              className="burst-item absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-10"
            >
              <div
                className="w-[75vw] md:w-[36vw] h-[66vh] overflow-hidden bg-ink shadow-[0_0_0_1px_rgba(245,241,234,0.18)]"
                data-cursor-theme="dark"
              >
                <ImageSlot
                  slot={item.src.replace("/", "")}
                  src={item.src}
                  label={item.lines.join(" / ")}
                  dark
                />
              </div>
              <div className="max-w-[32vw] max-md:hidden">
                <div className="mono-tag text-red mb-4">
                  Frame {String(i + 1).padStart(2, "0")}
                </div>
                <div
                  className={
                    "serif text-paper leading-tight " +
                    (item.compact ? "text-6xl whitespace-nowrap" : "text-4xl")
                  }
                >
                  {item.lines.map((line) => (
                    <div key={line} className="whitespace-nowrap">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* soul lines */}
        <div
          ref={soulWrap}
          className="absolute inset-0 flex flex-col items-center justify-center px-[8vw]"
        >
          <div
            ref={soul1}
            className="serif text-ink mb-6 text-center"
            style={{ fontSize: "clamp(28px, 7vw, 56px)" }}
          >
            这像是一场狂欢。
          </div>
          <div
            ref={soul2}
            className="serif text-ink mb-6 text-center"
            style={{ fontSize: "clamp(28px, 7vw, 56px)" }}
          >
            一场大家爆发想象力的狂欢。
          </div>
          <div
            ref={soul3}
            className="serif text-ink mb-10 text-center"
            style={{ fontSize: "clamp(28px, 7vw, 56px)" }}
          >
            一场 AI 技术革命般的狂欢。
          </div>
          <div
            ref={soulLine}
            className="w-[40vw] h-[1px] bg-ink/40 origin-left mb-10"
          />
          <div
            ref={soul4}
            className="serif text-red text-center"
            style={{ fontSize: "clamp(28px, 7vw, 56px)" }}
          >
            或者更准确地说——
            <br />
            它是一次集体松动。
          </div>
        </div>

        {/* finale */}
        <div
          ref={finaleWrap}
          className="absolute inset-0 px-[8vw] py-[10vh] text-ink"
        >
          <div className="mono-tag text-red mb-8">The real explosion</div>
          <div className="relative flex h-full flex-col justify-center">
            <div ref={finaleLead} className="max-w-[90vw] md:max-w-[70vw]">
              <div
                className="serif text-ink/80 leading-[1.22]"
                style={{ fontSize: "clamp(22px, 5.5vw, 42px)" }}
              >
                大家终于意识到——
                <br />
                原来自己也可以拥有
              </div>
            </div>
            <div
              ref={finaleCreativity}
              className="serif text-red leading-none my-2"
              style={{ fontSize: "clamp(56px, 13.5vw, 132px)" }}
            >
              创造力
            </div>
            <div className="relative mt-7 max-w-[92vw] md:max-w-[78vw]">
              <div
                ref={finaleBlindfold}
                className="serif text-ink leading-[1.18]"
                style={{ fontSize: "clamp(22px, 5.5vw, 42px)" }}
              >
                终于取下了眼罩，
                <br />
                揭开被传统教育封锁的
              </div>
              <div
                ref={finaleVeil}
                className="absolute left-0 top-[58%] h-[34%] w-full bg-ink"
                data-cursor-theme="dark"
              />
              <div
                ref={finaleImagination}
                className="serif text-red leading-none mt-3"
                style={{ fontSize: "clamp(52px, 12vw, 116px)" }}
              >
                想象力
              </div>
            </div>
          </div>
        </div>
        <div
          ref={finaleMeta}
          className="absolute left-[8vw] bottom-[6vh] mono-tag text-ink/75"
        >
          Works · 005–0xx · 服务了四个嘉宾：树林哥 · 姜哥 · 易兴哥 · 邱婷姐
        </div>
      </div>
    </SceneShell>
  );
}
