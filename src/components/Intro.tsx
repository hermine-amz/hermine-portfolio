"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { INTRO_KEY } from "@/components/intro-script";

const WORDS = [
  { word: "Azǎn ɖagbe", lang: "Fon" },
  { word: "Hello", lang: "Anglais" },
  { word: "E kaaro", lang: "Yoruba" },
  { word: "Hola", lang: "Espagnol" },
  { word: "Olá", lang: "Portugais" },
  { word: "Jambo", lang: "Swahili" },
  { word: "مرحبا", lang: "Arabe", dir: "rtl" },
  { word: "नमस्ते", lang: "Hindi" },
  { word: "こんにちは", lang: "Japonais" },
  { word: "你好", lang: "Chinois" },
  { word: "Bonjour", lang: "Français" },
];
const STEP = 200; // chaque mot
const LAST = 600; // « Bonjour » reste un peu plus
const CURTAIN = 700; // le rideau remonte

/**
 * Intro multilingue : « bonjour » dans 11 langues, puis le rideau découvre l'accueil.
 * Le script de <head> (intro-script.ts) décide si elle s'affiche ; ce composant ne fait que la jouer.
 */
export default function Intro() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    try {
      localStorage.setItem(INTRO_KEY, "1");
    } catch {}
    setLeaving(true);
    timers.current.push(window.setTimeout(() => delete document.documentElement.dataset.intro, CURTAIN));
  }, []);

  useEffect(() => {
    if (!document.documentElement.dataset.intro) return;
    WORDS.forEach((_, i) => {
      if (i > 0) timers.current.push(window.setTimeout(() => setIndex(i), i * STEP));
    });
    timers.current.push(window.setTimeout(finish, (WORDS.length - 1) * STEP + LAST));
    ref.current?.querySelector("button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);
    const t = timers.current;
    return () => {
      t.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish]);

  const { word, lang, dir } = WORDS[index];

  return (
    <div ref={ref} className={`intro ${leaving ? "intro-leaving" : ""}`} role="region" aria-label="Introduction">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.16),transparent_50%),radial-gradient(circle_at_85%_90%,rgba(110,47,99,0.55),transparent_55%)]" />
      <span className="absolute left-5 top-5 text-[17px] font-extrabold text-white sm:left-9 sm:top-9 sm:text-lg">
        hermine<span className="text-[#F1C6E6]">.</span>
      </span>
      <button
        type="button"
        onClick={finish}
        className="absolute right-5 top-3 rounded-full border-[1.5px] border-white/50 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 sm:right-9 sm:top-7"
      >
        Passer
      </button>

      <div className="relative flex flex-col items-center gap-3.5 text-white sm:gap-[22px]" aria-live="off">
        <div className="flex items-baseline gap-2.5 sm:gap-3.5">
          <span dir={dir} lang={undefined} className="intro-word text-[58px] italic leading-[1.05] sm:text-[120px]">
            {word}
          </span>
          <span className="h-3 w-3 shrink-0 rounded-full bg-[#F1C6E6] sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75 sm:text-sm">{lang}</span>
      </div>

      <div className="absolute bottom-[26px] left-1/2 flex -translate-x-1/2 gap-1.5 sm:bottom-[42px]" aria-hidden="true">
        {WORDS.map((w, i) => (
          <span
            key={w.lang}
            className="h-1.5 rounded-full transition-all duration-150 sm:h-[7px]"
            style={{ width: i === index ? 20 : 6, background: i <= index ? "#FFFFFF" : "rgba(255,255,255,0.35)" }}
          />
        ))}
      </div>
    </div>
  );
}
