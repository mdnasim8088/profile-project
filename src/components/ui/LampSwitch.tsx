"use client";
import { useEffect, useRef, useState } from "react";

/** Small hanging lamp: pull cord (drag/click/tap) toggles html[data-theme]. Light = existing white/orange, dark = ink. */
export default function LampSwitch() {
  const [dark, setDark] = useState(false);
  const [pull, setPull] = useState(0);
  const startY = useRef<number | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark";
    queueMicrotask(() => setDark(isDark));
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, []);
  const toggle = () => {
    setDark((d) => {
      const next = !d;
      document.documentElement.dataset.theme = next ? "dark" : "light";
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };
  return (
    <div className="fixed right-5 top-[74px] z-[90] scale-[0.82] origin-top flex flex-col items-center select-none" aria-label="Theme lamp">
      <div className="w-px bg-current opacity-50" style={{ height: 34 + pull }} />
      <button
        type="button"
        aria-label={dark ? "Turn light on" : "Turn light off"}
        aria-pressed={dark}
        className="relative flex flex-col items-center bg-transparent border-0 cursor-pointer touch-none"
        onPointerDown={(e) => { startY.current = e.clientY; (e.target as HTMLElement).setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (startY.current !== null) setPull(Math.max(0, Math.min(36, e.clientY - startY.current))); }}
        onPointerUp={() => { if (pull > 14 || startY.current !== null) toggle(); startY.current = null; setPull(0); }}
        style={{ transform: `translateY(${pull * 0.35}px)`, transition: pull ? "none" : "transform .45s cubic-bezier(.34,1.56,.64,1)" }}
      >
        <span className="block h-0 w-0 border-x-[22px] border-b-[26px] border-x-transparent border-b-[#F05A1A]" />
        <span className={`-mt-1 block h-6 w-6 rounded-full transition-all duration-500 ${dark ? "bg-[#6b6257]" : "bg-[#FFBE50] shadow-[0_0_28px_10px_rgba(255,170,60,.55)]"}`} />
        <span className="mt-1 block w-px bg-current opacity-60" style={{ height: 26 + pull }} />
        <span className="block h-2.5 w-2.5 rounded-full bg-[#F05A1A]" />
        <span
          className={`relative mt-2 flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-extrabold tracking-wide text-white shadow-lg ring-2 ring-white/70 ${
            dark
              ? "bg-gradient-to-r from-[#2F5D1F] via-[#5FA832] to-[#8CC63F] shadow-[0_6px_22px_rgba(95,168,50,.55)]"
              : "bg-gradient-to-r from-[#FF9A4D] via-[#F05A1A] to-[#D6360E] shadow-[0_6px_22px_rgba(240,90,26,.55)]"
          }`}
        >
          <span className="absolute -right-1 -top-1 flex h-3 w-3">
            <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${dark ? "bg-[#8CC63F]" : "bg-[#FF9A4D]"}`} />
            <span className={`relative inline-flex h-3 w-3 rounded-full ${dark ? "bg-[#B7DE7E]" : "bg-[#FFBE50]"}`} />
          </span>
          <span aria-hidden="true" className="animate-bounce text-[13px] leading-none">↓</span>
          Pull me · টান দাও
        </span>
      </button>
    </div>
  );
}
