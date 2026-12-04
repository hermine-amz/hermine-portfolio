"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, POSTS, VIDEOS, PROJECT_FILTERS, POST_FILTERS, VIDEO_FILTERS, type Project } from "@/data/site";
import { ToolList } from "@/components/ToolChip";
import { Placeholder, Tag } from "@/components/ui";
import { PostCard, VideoCard } from "@/components/cards";

export function Chips({ items, value, onChange, label }: { items: string[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div className="-mr-4 flex gap-2 overflow-x-auto pb-1 sm:mr-0 sm:flex-wrap" role="group" aria-label={label}>
      {items.map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          aria-pressed={value === i}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${value === i ? "bg-ink text-white" : "bg-white hover:text-prune"}`}
        >
          {i}
        </button>
      ))}
    </div>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const href = p.hasCaseStudy ? `/projets/${p.slug}` : p.link;
  const inner = (
    <>
      <div className="relative">
        <Placeholder label={`[Capture · ${p.title}]`} ratio="16 / 10" rounded="rounded-2xl" />
        {p.badge && (
          <span className="absolute left-3 top-3">
            <Tag bg="#FFFFFF">{p.badge}</Tag>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-2 pb-2">
        <span className="text-[13px] font-semibold text-muted">
          {p.category} · {p.year}
        </span>
        <h2 className="flex items-start justify-between gap-2 text-[21px] font-extrabold leading-tight">
          {p.title}
          {href && <ArrowUpRight size={20} className="mt-1 shrink-0 text-prune" aria-hidden="true" />}
        </h2>
        <span className="text-sm font-semibold text-prune">{p.context}</span>
        <p className="text-[15px] leading-relaxed text-muted">{p.summary}</p>
        <div className="mt-auto pt-1">
          <ToolList names={p.stack} />
        </div>
      </div>
    </>
  );
  const cls = "flex flex-col gap-4 rounded-3xl bg-white p-3.5 transition-shadow hover:shadow-[0_16px_40px_rgba(42,27,36,0.08)]";
  if (!href) return <article className={cls}>{inner}</article>;
  if (p.hasCaseStudy)
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  );
}

export function ProjectsGrid() {
  const [f, setF] = useState("Tous");
  const list = f === "Tous" ? PROJECTS : PROJECTS.filter((p) => p.filters.includes(f));
  return (
    <section className="flex flex-col gap-7">
      <Chips items={PROJECT_FILTERS} value={f} onChange={setF} label="Filtrer les projets" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {list.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}

export function VideosGrid() {
  const [f, setF] = useState("Toutes");
  const list = f === "Toutes" ? VIDEOS : VIDEOS.filter((v) => v.category === f);
  return (
    <section className="flex flex-col gap-7">
      <Chips items={VIDEO_FILTERS} value={f} onChange={setF} label="Filtrer les vidéos" />
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-5">
        {list.map((v) => (
          <VideoCard key={v.slug} v={v} />
        ))}
      </div>
    </section>
  );
}

export function BlogGrid() {
  const [f, setF] = useState("Tous");
  const list = f === "Tous" ? POSTS : POSTS.filter((p) => p.category === f);
  return (
    <section className="flex flex-col gap-7">
      <Chips items={POST_FILTERS} value={f} onChange={setF} label="Filtrer les articles" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {list.map((p) => (
          <PostCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}
