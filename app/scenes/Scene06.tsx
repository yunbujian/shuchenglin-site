"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { makeSceneTimeline, SceneShell, ChapterId } from "./_lib";

export default function Scene06() {
  const trigger = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLDivElement>(null);
  const bg = useRef<HTMLDivElement>(null);

  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  const r3 = useRef<HTMLDivElement>(null);
  const r4 = useRef<HTMLDivElement>(null);
  const r5 = useRef<HTMLDivElement>(null);
  const r6 = useRef<HTMLDivElement>(null);

  const butLine = useRef<HTMLDivElement>(null);
  const dotPulse = useRef<HTMLDivElement>(null);
  const successPage = useRef<HTMLDivElement>(null);
  const successCopy = useRef<HTMLDivElement>(null);
  const successPrefix = useRef<HTMLSpanElement>(null);
  const successWord = useRef<HTMLSpanElement>(null);

  const climaxRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const epilogue = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!trigger.current) return;
    const ctx = gsap.context(() => {
      const tl = makeSceneTimeline(trigger.current!);

      gsap.set(bg.current, { backgroundColor: "#F5F1EA" });
      tl.to(bg.current, { backgroundColor: "#FAFAF7", duration: 0.35 }, 0.5);

      gsap.set(chapterRef.current, { opacity: 0, letterSpacing: "0.4em" });
      tl.to(chapterRef.current, { opacity: 1, duration: 0.1 }, 0);

      const reflections = [r1, r2, r3, r4, r5, r6];
      reflections.forEach((r) =>
        gsap.set(r.current, { opacity: 0, y: 30 }),
      );
      const starts = [0.07, 0.12, 0.17, 0.23, 0.28, 0.33];
      reflections.forEach((r, i) => {
        tl.to(r.current, { opacity: 1, y: 0, duration: 0.05 }, starts[i]);
      });

      // fade reflections before the turn
      tl.to(
        reflections.map((r) => r.current),
        { opacity: 0, duration: 0.04 },
        0.39,
      );

      // doubt page
      gsap.set(butLine.current, { opacity: 0, y: 28 });
      gsap.set(dotPulse.current, { opacity: 0, scale: 0.5 });
      tl.to(butLine.current, { opacity: 1, y: 0, duration: 0.06 }, 0.42);
      tl.to(butLine.current, { opacity: 0, y: -20, duration: 0.04 }, 0.57);

      // success page
      gsap.set(successPage.current, { opacity: 0 });
      gsap.set(successCopy.current, { opacity: 1 });
      const successLines = successCopy.current?.querySelectorAll(".success-line");
      successLines?.forEach((el) => gsap.set(el, { opacity: 0, y: 22 }));
      gsap.set(successPrefix.current, { opacity: 0, x: -20 });
      gsap.set(successWord.current, {
        opacity: 0,
        y: 26,
        scale: 0.92,
        clipPath: "inset(0 0 100% 0)",
      });
      tl.to(successPage.current, { opacity: 1, duration: 0.025 }, 0.6);
      successLines?.forEach((el, i) => {
        tl.to(el, { opacity: 1, y: 0, duration: 0.024 }, 0.62 + i * 0.018);
      });
      tl.to(successPrefix.current, { opacity: 1, x: 0, duration: 0.035 }, 0.725);
      tl.to(
        successWord.current,
        { opacity: 1, y: 0, scale: 1, clipPath: "inset(0 0 0% 0)", duration: 0.06 },
        0.758,
      );
      tl.to(successPage.current, { opacity: 0, y: -20, duration: 0.04 }, 0.812);

      // line 1: "这场 AI 狂欢里，" - characters
      // line 2: "我看到了巨大的希望。" - "巨大的希望" red
      climaxRefs.current.forEach((el) => {
        gsap.set(el, { opacity: 0, y: 30 });
      });
      climaxRefs.current.forEach((el, i) => {
        tl.to(el, { opacity: 1, y: 0, duration: 0.012 }, 0.802 + i * 0.0045);
      });

      // epilogue
      gsap.set(epilogue.current, { opacity: 0 });
      tl.to(
        climaxRefs.current,
        { opacity: 0, duration: 0.045 },
        0.948,
      );
      tl.to(epilogue.current, { opacity: 1, duration: 0.04 }, 0.962);

      const eps = epilogue.current?.querySelectorAll(".ep");
      if (eps) {
        eps.forEach((el, i) => {
          gsap.set(el, { opacity: 0, y: 20 });
          tl.to(el, { opacity: 1, y: 0, duration: 0.014 }, 0.968 + i * 0.006);
        });
      }

      // hold epilogue to scene end
    }, trigger);
    return () => ctx.revert();
  }, []);

  const climaxLine1 = "这场 AI 狂欢里，";
  const climaxLine2 = "我看到了";
  const climaxLine3 = "巨大的希望。";

  return (
    <SceneShell id="scene-06" heightVh={760} triggerRef={trigger}>
      <div ref={bg} className="relative w-full h-full">
        <div ref={chapterRef}>
          <ChapterId numeral="Ⅴ." zh="冷静" en="The Quiet After" />
        </div>

        {/* slow reflections */}
        <div className="absolute left-[10vw] top-[14vh] right-[10vw] space-y-8 max-w-[66vw]">
          <div ref={r1} className="serif text-ink" style={{ fontSize: "min(40px, 3.2vw)" }}>
            这二十多天很慢。
          </div>
          <div ref={r2} className="serif text-ink/85" style={{ fontSize: "min(40px, 3.2vw)" }}>
            慢的是探索，是实践，是来回试错。
          </div>
          <div ref={r3} className="serif text-ink" style={{ fontSize: "min(40px, 3.2vw)" }}>
            但相反是，成长的斜率飞快
          </div>
          <div ref={r4} className="serif text-ink/85" style={{ fontSize: "min(40px, 3.2vw)" }}>
            群里的大家，短短三天
          </div>
          <div ref={r5} className="serif text-red" style={{ fontSize: "min(54px, 4.2vw)" }}>
            天翻地覆的变化。
          </div>
          <div ref={r6} className="mono-tag text-ink/45 pt-4">
            growth curve / not linear
          </div>
        </div>

        {/* turn */}
        <div
          ref={butLine}
          className="absolute left-[9vw] top-1/2 max-w-[80vw] -translate-y-1/2 serif text-ink leading-[1.18]"
          style={{ fontSize: "min(52px, 4.2vw)" }}
        >
          <div className="mb-8 text-ink/68 leading-[1.35]" style={{ fontSize: "min(34px, 2.8vw)" }}>
            过程并非一帆风顺
            <br />
            一次次对比中，我的东西也按在地上摩擦
          </div>
          失败一次又一次，
          <br />
          开始羡慕嫉妒那些，
          <br />
          图片网站做得牛逼的人。
          <br />
          <span className="text-red">难道自己就是不行吗？</span>
        </div>
        <div
          ref={dotPulse}
          className="hidden"
        />

        <div
          ref={successPage}
          className="absolute inset-x-[8vw] top-0 bottom-0 grid grid-cols-[1fr_auto] items-center gap-[6vw]"
        >
          <div
            ref={successCopy}
            className="serif text-ink/78 leading-[1.28] max-w-[52vw]"
            style={{ fontSize: "min(44px, 3.6vw)" }}
          >
            <div className="success-line">从完全不懂编程，</div>
            <div className="success-line">到一张张精美的图，</div>
            <div className="success-line">一个小程序，一个网站；</div>
            <div className="success-line">眼前似乎是失败，</div>
            <div className="success-line">但回头看</div>
          </div>
          <div
            className="serif text-ink leading-none whitespace-nowrap text-right"
            style={{ fontSize: "min(124px, 9.6vw)" }}
          >
            <span ref={successPrefix} className="inline-block">全是</span>
            <span ref={successWord} className="inline-block text-red ml-4">
              成功
            </span>
          </div>
        </div>

        {/* climax */}
        <div
          className="absolute left-[8vw] top-1/2 -translate-y-1/2 max-w-[86vw] serif leading-[1.05] text-left"
          style={{ fontSize: "min(136px, 10.8vw)" }}
        >
          <div>
            {climaxLine1.split("").map((ch, i) => (
              <span
                key={`a${i}`}
                ref={(el) => { climaxRefs.current[i] = el; }}
                className="inline-block text-ink"
              >
                {ch}
              </span>
            ))}
          </div>
          <div>
            {climaxLine2.split("").map((ch, i) => (
              <span
                key={`b${i}`}
                ref={(el) => {
                  climaxRefs.current[climaxLine1.length + i] = el;
                }}
                className="inline-block text-ink"
              >
                {ch}
              </span>
            ))}
            <span className="inline-block whitespace-nowrap text-red">
              {climaxLine3.split("").map((ch, i) => (
                <span
                  key={`c${i}`}
                  ref={(el) => {
                    climaxRefs.current[
                      climaxLine1.length + climaxLine2.length + i
                    ] = el;
                  }}
                  className="inline-block"
                >
                  {ch}
                </span>
              ))}
            </span>
          </div>
        </div>

        {/* epilogue */}
        <div
          ref={epilogue}
          className="absolute left-[8vw] right-[8vw] top-[18vh] bottom-[9vh] grid grid-cols-[0.8fr_1.45fr] items-center gap-[7vw] text-ink"
        >
          <div className="ep border-l border-red pl-6">
            <div className="mono-tag text-red mb-5">The Quiet After</div>
            <div
              className="serif text-ink leading-[0.98]"
              style={{ fontSize: "min(70px, 5.5vw)" }}
            >
              我也
              <br />
              <span className="text-red">焦虑</span>
            </div>
          </div>
          <div
            className="serif text-ink/82 leading-[1.55] space-y-7"
            style={{ fontSize: "min(34px, 2.8vw)" }}
          >
            <div className="ep">
              马上毕业，即将进入职场。
            </div>
            <div className="ep">
              怕还没踏入 AI 时代的门槛，
              <br />
              就先被磨平了棱角。
            </div>
            <div className="ep text-red leading-[1.32]" style={{ fontSize: "min(44px, 3.5vw)" }}>
              AI时代是给年轻人的机会。
            </div>
            <div className="ep">
              没有失败，
              <br />
              只有成功的经验。
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
