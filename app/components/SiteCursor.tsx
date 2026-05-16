"use client";

import { useEffect, useRef, useState } from "react";

const DARK_CLASS_MARKERS = ["bg-ink", "bg-[#050505]", "text-paper"];

function colorIsDark(color: string) {
  const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([.\d]+))?\)/);
  if (!match) return false;

  const alpha = match[4] === undefined ? 1 : Number(match[4]);
  if (alpha < 0.35) return false;

  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.28;
}

function elementSuggestsDark(element: Element) {
  if (!(element instanceof HTMLElement)) return false;
  if (
    element.classList.contains("site-cursor-ring") ||
    element.classList.contains("site-cursor-dot") ||
    element.classList.contains("site-cursor-ripple")
  ) {
    return false;
  }

  let current: HTMLElement | null = element;
  while (current) {
    if (current.dataset.cursorTheme === "dark") return true;
    const className = current.className.toString();
    if (DARK_CLASS_MARKERS.some((marker) => className.includes(marker))) {
      return true;
    }
    if (colorIsDark(window.getComputedStyle(current).backgroundColor)) {
      return true;
    }
    current = current.parentElement;
  }
  return false;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
  dark: boolean;
}

export default function SiteCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let ringX = x;
    let ringY = y;

    const updateTheme = () => {
      const onDark = document.elementsFromPoint(x, y).some(elementSuggestsDark);
      document.documentElement.classList.toggle("cursor-on-dark", onDark);
    };

    const render = () => {
      ringX += (x - ringX) * 0.22;
      ringY += (y - ringY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      frame = window.requestAnimationFrame(render);
    };

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      document.documentElement.classList.add("cursor-ready");
      updateTheme();
    };

    const press = (e: PointerEvent) => {
      document.documentElement.classList.add("cursor-pressed");
      // Spawn ripple at click point
      const dark = document.elementsFromPoint(e.clientX, e.clientY).some(elementSuggestsDark);
      const id = ++idRef.current;
      setRipples((rs) => [...rs, { id, x: e.clientX, y: e.clientY, dark }]);
      window.setTimeout(() => {
        setRipples((rs) => rs.filter((r) => r.id !== id));
      }, 800);
    };
    const release = () => document.documentElement.classList.remove("cursor-pressed");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      document.documentElement.classList.remove("cursor-ready", "cursor-pressed", "cursor-on-dark");
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="site-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="site-cursor-dot" aria-hidden="true" />
      {ripples.map((r) => (
        <span
          key={r.id}
          className={`site-cursor-ripple ${r.dark ? "is-dark" : ""}`}
          style={{ left: r.x, top: r.y }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
