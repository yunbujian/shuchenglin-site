"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell, ChapterId } from "./_lib";
import ImageSlot from "../components/ImageSlot";
import TiltCard from "../components/TiltCard";

export default function Scene04() {
  const trigger = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLDivElement>(null);
  const bridgeCopy = useRef<HTMLDivElement>(null);
  const wall1 = useRef<HTMLDivElement>(null);
  const wall1Sub = useRef<HTMLDivElement>(null);
  const wall2 = useRef<HTMLDivElement>(null);
  const wall2Sub = useRef<HTMLDivElement>(null);
  const pivot = useRef<HTMLDivElement>(null);
  const beam = useRef<HTMLDivElement>(null);
  const workL = useRef<HTMLDivElement>(null);
  const workR = useRef<HTMLDivElement>(null);
  const quote = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);

      gsap.set(chapterRef.current, { opacity: 0 });
      gsap.set(bridgeCopy.current, { opacity: 0, y: 28 });
      tl.to(chapterRef.current, { opacity: 1, duration: 0.06 }, 0.03);
      tl.to(bridgeCopy.current, { opacity: 1, y: 0, duration: 0.08 }, 0.05);
      tl.to(bridgeCopy.current, { opacity: 0, y: -18, duration: 0.05 }, 0.18);

      // walls rise
      gsap.set(wall1.current, {
        scaleY: 0,
        transformOrigin: "bottom",
      });
      gsap.set(wall1Sub.current, { opacity: 0, y: 22 });
      gsap.set(wall2.current, {
        scaleY: 0,
        transformOrigin: "bottom",
      });
      gsap.set(wall2Sub.current, { opacity: 0, y: 22 });

      tl.to(
        wall1.current,
        { scaleY: 1, duration: 0.12, ease: "power3.out" },
        0.22,
      );
      tl.to(wall1Sub.current, { opacity: 1, y: 0, duration: 0.1 }, 0.33);
      tl.to(
        wall2.current,
        { scaleY: 1, duration: 0.1, ease: "power3.out" },
        0.45,
      );
      tl.to(wall2Sub.current, { opacity: 1, y: 0, duration: 0.1 }, 0.53);

      // walls collapse to sides
      gsap.set(pivot.current, { opacity: 0, y: 30 });
      gsap.set(beam.current, { opacity: 0, scaleY: 0, transformOrigin: "top" });
      tl.to(
        wall1.current,
        { x: "-100%", opacity: 0, duration: 0.08 },
        0.63,
      );
      tl.to(
        [wall1Sub.current, wall2Sub.current],
        { opacity: 0, duration: 0.05 },
        0.63,
      );
      tl.to(
        wall2.current,
        { x: "100%", opacity: 0, duration: 0.08 },
        0.63,
      );
      tl.to(pivot.current, { opacity: 1, y: 0, duration: 0.08 }, 0.68);
      tl.to(
        beam.current,
        { opacity: 1, scaleY: 1, duration: 0.07 },
        0.74,
      );

      // works appear
      gsap.set(workL.current, { opacity: 0, y: 60 });
      gsap.set(workR.current, { opacity: 0, y: 60 });
      tl.to(pivot.current, { opacity: 0, duration: 0.04 }, 0.78);
      tl.to(beam.current, { opacity: 0, duration: 0.04 }, 0.78);
      tl.to(workL.current, { opacity: 1, y: 0, duration: 0.08 }, 0.8);
      tl.to(workR.current, { opacity: 1, y: 0, duration: 0.08 }, 0.84);

      // closing quote
      gsap.set(quote.current, { opacity: 0, y: 30 });
      tl.to(
        [workL.current, workR.current],
        { opacity: 0.15, duration: 0.04 },
        0.96,
      );
      tl.to(quote.current, { opacity: 1, y: 0, duration: 0.04 }, 0.97);
    }, trigger);
    return () => ctx.revert();
  }, []);

  return (
    <SceneShell id="scene-04" heightVh={820} triggerRef={trigger}>
      <div className="relative w-full h-full">
        <div ref={chapterRef}>
          <ChapterId numeral="Ⅲ." zh="转向" en="The Pivot" />
        </div>

        <div
          ref={bridgeCopy}
          className="absolute left-[8vw] top-1/2 max-w-[70vw] -translate-y-1/2 text-left"
        >
          <div
            className="serif text-ink leading-[1.12]"
            style={{ fontSize: "clamp(32px, 8vw, 72px)" }}
          >
            前进之路很快遇到挫折。
            <br />
            <span className="text-red">两堵墙</span>挡住了去路
          </div>
        </div>

        {/* Wall 1 */}
        <div
          ref={wall1}
          className="absolute left-[4vw] top-[14vh] w-[42vw] h-[54vh] bg-ink text-paper p-5 flex flex-col md:left-[6vw] md:w-[36vw] md:h-[64vh] md:p-10"
          style={{ willChange: "transform" }}
        >
          <div className="mono-tag opacity-80 mb-6">第一堵</div>
          <div className="serif leading-tight" style={{ fontSize: "clamp(26px, 6vw, 56px)" }}>
            小程序的更新
            <br />
            无法上传。
          </div>
        </div>
        <div
          ref={wall1Sub}
          className="absolute left-[9vw] top-[50vh] w-[30vw] border border-paper/25 bg-paper-white px-6 py-5 text-ink shadow-sm max-md:hidden"
        >
          <div className="mono-tag text-red mb-3">为什么被挡住</div>
          <div className="serif text-2xl leading-snug">
            观点集合属于信息服务，
            <br />
            需要个体工商户主体。
          </div>
          <div className="mt-3 text-base leading-relaxed text-ink/75">
            普通账号无法继续上传更新。
          </div>
        </div>

        {/* Wall 2 */}
        <div
          ref={wall2}
          className="absolute right-[4vw] top-[30vh] w-[42vw] h-[46vh] bg-ink text-paper p-5 flex flex-col md:right-[6vw] md:w-[36vw] md:h-[56vh] md:p-10"
          style={{ willChange: "transform" }}
        >
          <div className="mono-tag opacity-80 mb-6">第二堵</div>
          <div className="serif leading-tight" style={{ fontSize: "clamp(26px, 6vw, 56px)" }}>
            毕业论文的答辩
            <br />
            在逼近。
          </div>
        </div>
        <div
          ref={wall2Sub}
          className="absolute right-[9vw] top-[58vh] w-[30vw] border border-paper/25 bg-paper-white px-6 py-5 text-ink shadow-sm max-md:hidden"
        >
          <div className="mono-tag text-red mb-3">第二个压力</div>
          <div className="serif text-2xl leading-snug">
            大项目暂时推不动，
            <br />
            但练习不能停。
          </div>
          <div className="mt-3 text-base leading-relaxed text-ink/75">
            我需要一个更轻、更快、更容易试错的方向。
          </div>
        </div>

        {/* Pivot moment */}
        <div
          ref={pivot}
          className="absolute left-1/2 top-1/2 w-[80vw] -translate-x-1/2 -translate-y-1/2 text-center"
        >
          <div
            className="serif text-ink leading-tight"
            style={{ fontSize: "clamp(28px, 7vw, 58px)" }}
          >
            AI 时代的试错成本无限低
          </div>
          <div
            className="serif text-ink leading-tight mt-6"
            style={{ fontSize: "clamp(40px, 10vw, 92px)" }}
          >
            于是我转向「
            <span className="inline-block border border-red px-4 text-red">
              网站
            </span>
            」；
          </div>
          <div className="mt-8 text-ink/68 text-2xl leading-relaxed">
            换一条还能继续试错的路。
          </div>
        </div>
        <div
          ref={beam}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 w-[2px] h-[40vh]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(217,52,28,0.9), transparent)",
            filter: "blur(2px)",
          }}
        />

        {/* Two works */}
        <div
          ref={workL}
          className="absolute left-[3vw] right-[3vw] top-[8vh] h-[42vh] border border-ink/15 p-4 flex flex-col md:left-[5vw] md:right-auto md:top-[16vh] md:w-[40vw] md:h-[68vh] md:p-8"
        >
          <div className="flex items-center justify-between gap-6 mb-5">
            <div>
              <div className="mono-tag text-red mb-2">Work · 003</div>
              <div className="serif text-3xl leading-tight">先行</div>
            </div>
            <div className="mono-tag border border-ink/25 px-3 py-2 text-ink/75">
              作品展示平台
            </div>
          </div>
          <TiltCard className="flex-1 rounded-sm overflow-hidden" maxTilt={7} scale={1.03}>
            <ImageSlot slot="works/xianxing.png" src="/works/xianxing.png" label="先行 · 作品展示平台" />
          </TiltCard>
          <div className="mt-6 border-t border-ink/20 pt-5">
            <div className="mono-tag text-red mb-3">这次学到</div>
            <div className="text-base text-ink/85 leading-[1.75]">
              第一次摸到了云服务、数据存储、邮箱注册验证和后端逻辑。
              <span className="serif text-red text-xl"> 它最后无人问津，</span>
              但我看到了「一个网站背后的整座冰山」。
            </div>
          </div>
        </div>
        <div
          ref={workR}
          className="absolute left-[3vw] right-[3vw] top-[53vh] h-[42vh] border border-ink/15 p-4 flex flex-col group md:left-auto md:right-[5vw] md:top-[16vh] md:w-[40vw] md:h-[68vh] md:p-8"
        >
          <div className="flex items-center justify-between gap-6 mb-5">
            <div>
              <div className="mono-tag text-red mb-2">Work · 004</div>
              <div className="serif text-3xl leading-tight">个人介绍网站</div>
            </div>
            <div className="mono-tag border border-ink/25 px-3 py-2 text-ink/75">
              自我表达实验
            </div>
          </div>
          <div className="serif text-2xl leading-snug mb-5 text-ink/85">
            借鉴一位博主的审美，
            <br />
            搭出「我是谁」的第一版载体。
          </div>
          <TiltCard className="flex-1 rounded-sm relative overflow-hidden" maxTilt={7} scale={1.03}>
            <ImageSlot slot="works/about1.png" src="/works/about1.png" label="个人介绍网站" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="./works/about2.png"
              alt="个人介绍网站 / 第二页"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
            <div className="absolute bottom-3 right-3 mono-tag text-paper bg-ink/70 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              你正在看的可能就是它的下一代
            </div>
          </TiltCard>
          <div className="mt-5 border-t border-ink/20 pt-4">
            <div className="mono-tag text-red mb-2">这次确认</div>
            <div className="text-base text-ink/85 leading-[1.7]">
              网站可以承载一个人的气质、作品和判断。
              <span className="serif text-red text-xl"> 它不只是页面，</span>
              也是表达自己的容器。
            </div>
          </div>
        </div>

        {/* closing quote */}
        <div
          ref={quote}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 serif text-ink text-center max-w-[60vw] leading-[1.4]"
          style={{ fontSize: "clamp(22px, 5.5vw, 40px)" }}
        >
          卡住的那一刻，
          <br />
          我反而第一次真正理解了「产品」和「需求」。
          <div className="mt-8 text-ink/70" style={{ fontSize: "clamp(17px, 4.5vw, 28px)" }}>
            闭门造车和直面市场
            <br />
            是两件完全不同的事
            <br />
            所以我必须从「能做」转向「有人需要」。
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
