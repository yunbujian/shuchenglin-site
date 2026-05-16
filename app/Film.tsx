"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import MusicToggle from "./components/MusicToggle";
import SiteCursor from "./components/SiteCursor";
import Scene00 from "./scenes/Scene00";
import Scene01 from "./scenes/Scene01";
import Scene02 from "./scenes/Scene02";
import Scene03 from "./scenes/Scene03";
import Scene04 from "./scenes/Scene04";
import Scene05 from "./scenes/Scene05";
import Scene06 from "./scenes/Scene06";
import Scene07 from "./scenes/Scene07";
import Scene08 from "./scenes/Scene08";
import Scene09 from "./scenes/Scene09";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CHAPTERS = ["Ⅰ", "Ⅱ", "Ⅲ", "Ⅳ", "Ⅴ"];

export default function Film() {
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(-1);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // global progress bar
      ScrollTrigger.create({
        start: 0,
        end: () =>
          document.documentElement.scrollHeight - window.innerHeight,
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      // chapter highlight per-act trigger
      const chapterRanges: Array<[string, number]> = [
        ["scene-01", 0],
        ["scene-03", 1],
        ["scene-04", 2],
        ["scene-05", 3],
        ["scene-06", 4],
      ];
      chapterRanges.forEach(([id, idx]) => {
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) setActiveChapter(idx);
          },
        });
      });

      // refresh after fonts/images settle
      const t = setTimeout(() => ScrollTrigger.refresh(), 600);
      return () => clearTimeout(t);
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div className="reduce-motion-fallback bg-paper text-ink px-8 py-24 max-w-2xl mx-auto serif text-xl leading-relaxed">
        <p className="mb-8 mono-tag text-red">Reduced motion · 纯文本版</p>
        <h1 className="text-5xl mb-12 leading-tight">
          一条 AI <span className="text-red">野蛮生长</span>之路
        </h1>
        <p className="mb-6">AI 之路最早是从一张观点海报开始的。树林说：「能不能做一个系统的东西」。这句话像一颗种子。不同形式载体的价值相差巨大。</p>
        <p className="mb-6">动手做大东西之前，我先给自己造了点趁手的工具——历史剪贴板、AI 资讯简报。这是我今年最大的觉醒：任何当下的需求，都可以让 AI 做成反复可用的工具。</p>
        <p className="mb-6">在这之前我从没接触过编程。70 小时，林深有径从 0 行代码长成了一个能跑的小程序。自然语言，是这一代人的新编程语言。第一次把想法拆到能运行。</p>
        <p className="mb-6">前进之路很快遇到挫折。两堵墙挡住了去路：小程序无法上架，毕业论文逼近。于是我转向网站——先行、个人介绍。换一条还能继续试错的路。第一次摸到一个网站背后的整座冰山。</p>
        <p className="mb-6">即刻上一条帖子让我意外打开了狂欢的大门。三天，四个嘉宾，上千张人物大字海报。群里的创造力开始集中爆发。</p>
        <p className="mb-6">这二十多天很慢。慢的是探索，是实践，是来回试错。但相反是，成长的斜率飞快。群里的大家，短短三天，天翻地覆的变化。过程并非一帆风顺，一次次对比中，我的东西也按在地上摩擦。</p>
        <p className="text-4xl my-12 leading-tight">
          这场 AI 狂欢里，我看到了<span className="text-red">巨大的希望</span>。
        </p>
        <p className="text-2xl mb-6">心可以碎，手不能停。</p>
        <p className="text-2xl text-red">AI时代是给年轻人的机会。</p>
      </div>
    );
  }

  return (
    <main className="story-root bg-paper text-ink">
      <SiteCursor />

      {/* progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none">
        <div
          ref={progressRef}
          className="h-full bg-red origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* chapter indicator */}
      <div className="fixed top-3 right-4 md:top-6 md:right-8 z-40 mono-tag text-ink/75 pointer-events-none">
        <div className="flex gap-2 md:gap-3">
          {CHAPTERS.map((c, i) => (
            <span
              key={c}
              className={
                "transition-opacity duration-300 " +
                (i === activeChapter ? "text-red opacity-100" : "opacity-40")
              }
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      <MusicToggle />
      <AutoPlayButton />

      <Scene00 />
      <Scene01 />
      <Scene02 />
      <Scene07 />
      <Scene03 />
      <Scene04 />
      <Scene05 />
      <Scene06 />
      <Scene08 />
      <Scene09 />
    </main>
  );
}

function AutoPlayButton() {
  const frameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const targetScrollRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;

    const tick = (time: number) => {
      const last = lastTimeRef.current ?? time;
      const delta = Math.min(time - last, 48);
      lastTimeRef.current = time;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const target = Math.min(
        (targetScrollRef.current ?? window.scrollY) + delta * 0.36,
        maxScroll,
      );
      targetScrollRef.current = target;

      const eased = window.scrollY + (target - window.scrollY) * 0.18;
      const next = target >= maxScroll - 2 ? target : eased;
      window.scrollTo(0, next);

      if (next >= maxScroll - 2) {
        setPlaying(false);
        return;
      }

      frameRef.current = window.requestAnimationFrame(tick);
    };

    frameRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = null;
      lastTimeRef.current = null;
      targetScrollRef.current = null;
    };
  }, [playing]);

  return (
    <button
      type="button"
      onClick={() => setPlaying((value) => !value)}
      className="fixed bottom-4 left-4 md:bottom-6 md:left-8 z-50 border border-white px-3 py-2 md:px-4 md:py-3"
      aria-pressed={playing}
      style={{ mixBlendMode: "difference" }}
    >
      <span className="mono-tag text-white">{playing ? "暂停播放" : "自动播放"}</span>
    </button>
  );
}
