"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS } from "@/data/site";
import { ToolList } from "@/components/ToolChip";
import { Placeholder } from "@/components/ui";

const TONES = ["#FFFFFF", "#F4EAF3", "#E8DCE6"];

/**
 * Le texte du projet reste fixe à gauche pendant que ses captures défilent à droite.
 * Sur mobile : une simple liste de cartes.
 */
export default function ProjectsScroll() {
  const featured = PROJECTS.slice(0, 3);
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const p = featured[active];

  return (
    <>
      {/* Ordinateur */}
      <div className="hidden gap-10 md:flex">
        <div className="sticky top-28 flex h-fit flex-[1_1_340px] flex-col gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-4"
            >
              <span className="text-[13px] font-semibold text-muted">
                0{active + 1} / 0{PROJECTS.length} · {p.category}
              </span>
              <strong className="text-[30px] font-extrabold leading-[1.15]">{p.title}</strong>
              <span className="text-sm font-semibold text-prune">{p.context}</span>
              <p className="text-base leading-relaxed text-muted">{p.summary}</p>
              <ToolList names={p.stack} />
              <Link
                href={p.hasCaseStudy ? `/projets/${p.slug}` : "/projets"}
                className="self-start rounded-full bg-prune px-[22px] py-3 text-[15px] font-semibold text-white hover:bg-prune-dark"
              >
                {p.hasCaseStudy ? "Voir l'étude de cas" : "Voir le projet"}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex flex-[999_1_560px] flex-col gap-24">
          {featured.map((proj, i) => (
            <div
              key={proj.slug}
              data-index={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="grid grid-cols-2 gap-5"
            >
              <Placeholder label={`[Capture principale · ${proj.title}]`} tone={TONES[i % 3]} className="col-span-2" />
              <Placeholder label="[Capture 2]" ratio="4 / 3" tone="#F4EAF3" />
              <Placeholder label="[Capture 3]" ratio="4 / 3" tone="#E8DCE6" />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="flex flex-col gap-4 md:hidden">
        {featured.map((proj) => (
          <Link key={proj.slug} href={proj.hasCaseStudy ? `/projets/${proj.slug}` : "/projets"} className="flex flex-col overflow-hidden rounded-3xl bg-white">
            <Placeholder label="[Capture]" ratio="16 / 10" rounded="rounded-none" />
            <div className="flex flex-col gap-1.5 p-[18px]">
              <span className="text-xs font-semibold text-prune">{proj.category}</span>
              <strong className="text-lg leading-tight">{proj.title}</strong>
              <span className="text-[13px] text-muted">{proj.stack.join(" · ")}</span>
            </div>
          </Link>
        ))}
        <Link href="/projets" className="rounded-full border-[1.5px] border-rose p-3.5 text-center font-semibold text-prune">
          Tous les projets
        </Link>
      </div>
    </>
  );
}
