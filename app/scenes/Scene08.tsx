"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell } from "./_lib";

const INSIGHTS = [
  {
    n: "01",
    body: "不同账号主体能触碰的业务范围不同。\n观点集合属于信息服务，需要个体工商户。",
    by: "—— 林深有径",
    align: "left",
  },
  {
    n: "02",
    body: "MVP 不是一个版本，是一种思维方式。\n先做出最小能跑的东西，再让它一层一层长大。",
    by: "—— 林深有径",
    align: "right",
  },
  {
    n: "03",
    body: "自然语言是这一代人的新编程语言。\n我没学过代码，但我学会了和模型对话。",
    by: "—— 那一周每天十小时",
    align: "center",
  },
  {
    n: "04",
    body: "卡住的那一刻，往往是真正学到东西的那一刻。",
    by: "—— 审核被驳回那天",
    align: "left",
  },
  {
    n: "05",
    body: "前端是脸，后端是骨架。\n我以前只在乎脸，现在我开始在乎骨架。",
    by: "—— 先行",
    align: "right",
  },
  {
    n: "06",
    body: "做图的进步不来自天赋，来自拆解。\n看见别人做得好，学会的不是模仿，是拆解。",
    by: "—— 狂欢三天",
    align: "left",
  },
  {
    n: "07",
    body: "取下眼罩之后才发现，\n被封锁的不是技术能力，是想象力本身。",
    by: "—— 狂欢三天",
    align: "center",
  },
  {
    n: "08",
    body: "任何你当下有的需求，\n都可以让 AI 给你做成反复可用的工具。",
    by: "—— 小工具",
    align: "right",
  },
  {
    n: "09",
    body: "独立开发者不是「一个人做所有事」，\n是「知道每件事大概要花多少力气」。",
    by: "—— 21 天之后",
    align: "left",
  },
];

export default function Scene08() {
  const trigger = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);

      gsap.set(heading.current, { opacity: 0, y: 20 });
      tl.to(heading.current, { opacity: 1, y: 0, duration: 0.05 }, 0);
      tl.to(heading.current, { opacity: 0, duration: 0.04 }, 0.18);

      // credits-style: container starts BELOW viewport, scrolls all the way up
      const scrollerEl = scroller.current!;
      gsap.set(scrollerEl, { y: "100vh" });
      tl.to(
        scrollerEl,
        { y: "-100%", duration: 0.88, ease: "none" },
        0.06,
      );

      // each insight fades in once it enters the visible band
      scrollerEl.querySelectorAll(".insight").forEach((el) => {
        gsap.set(el, { opacity: 1 });
      });
    }, trigger);
    return () => ctx.revert();
  }, []);

  return (
    <SceneShell id="scene-08" heightVh={320} triggerRef={trigger}>
      <div className="relative w-full h-full">
        <div
          ref={heading}
          className="absolute left-[8vw] top-[12vh] text-ink"
        >
          <div className="mono-tag text-red mb-5">After 21 days</div>
          <div className="flex items-end gap-6 border-y border-ink/18 py-5">
            <div
              className="serif leading-none"
              style={{ fontSize: "clamp(40px, 10vw, 92px)" }}
            >
              成功的<span className="text-red">经验</span>
            </div>
            <div className="mb-2 h-px w-[16vw] bg-ink/28" />
          </div>
          <div className="mt-5 max-w-[520px] text-base leading-[1.9] text-ink/62">
            失败只是当时的命名，回头看，全都在把下一次推得更近。
          </div>
        </div>

        <div
          ref={scroller}
          className="absolute left-0 right-0 top-0 will-change-transform"
        >
          <div className="max-w-[80vw] mx-auto py-[10vh] space-y-[14vh]">
            {INSIGHTS.map((ins) => {
              const align =
                ins.align === "left"
                  ? "text-left mr-auto"
                  : ins.align === "right"
                  ? "text-right ml-auto"
                  : "text-center mx-auto";
              return (
                <div
                  key={ins.n}
                  className={`insight max-w-[85vw] md:max-w-[44vw] ${align}`}
                >
                  <div className="mono-tag text-red mb-3">{ins.n}</div>
                  <div
                    className="serif text-ink whitespace-pre-line leading-[1.5]"
                    style={{ fontSize: "clamp(18px, 5vw, 32px)" }}
                  >
                    {ins.body}
                  </div>
                  <div className="mono-tag text-ink/70 mt-4">{ins.by}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
