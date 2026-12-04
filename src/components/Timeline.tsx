"use client";

import { MotionConfig, motion } from "motion/react";
import { KIND_STYLE, TIMELINE } from "@/data/site";

/** Frise verticale : chaque étape glisse vers le haut en entrant dans l'écran. */
export default function Timeline() {
  return (
    <MotionConfig reducedMotion="user">
    <ol className="relative flex flex-col gap-5 pl-9 sm:pl-12">
      <span className="absolute bottom-2 left-[10px] top-2 w-[3px] rounded bg-rose sm:left-[14px]" aria-hidden="true" />
      {TIMELINE.map((s, i) => {
        const goal = s.kind === "Objectif";
        return (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
            className={`relative flex flex-col gap-2 rounded-[22px] p-[22px] sm:p-7 ${goal ? "border-[1.5px] border-dashed border-rose bg-transparent" : "bg-white"}`}
          >
            <span
              className={`absolute -left-[35px] top-7 h-[22px] w-[22px] rounded-full border-[5px] border-cloud sm:-left-[45px] ${goal ? "bg-white ring-2 ring-prune ring-inset" : "bg-prune"}`}
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: KIND_STYLE[s.kind].bg, color: KIND_STYLE[s.kind].fg }}>
                {s.kind}
              </span>
              <span className="text-[13px] font-semibold text-muted">{s.period}</span>
            </div>
            <strong className="text-lg leading-snug sm:text-xl">{s.title}</strong>
            <span className="text-sm font-semibold text-prune">{s.place}</span>
            <p className="text-[15px] leading-relaxed text-muted">{s.desc}</p>
          </motion.li>
        );
      })}
    </ol>
    </MotionConfig>
  );
}
