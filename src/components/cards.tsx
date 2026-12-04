import Link from "next/link";
import { Clock, Play } from "lucide-react";
import { POST_CATEGORIES, type Post, type Video } from "@/data/site";
import { Placeholder, Tag } from "@/components/ui";

export function PlayButton({ size = 52 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full bg-white/90 text-prune shadow-[0_8px_24px_rgba(42,27,36,0.15)]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Play size={Math.round(size / 2.6)} fill="currentColor" strokeWidth={0} />
    </span>
  );
}

export function VideoCard({ v, small = false }: { v: Video; small?: boolean }) {
  return (
    <Link href={`/videos#${v.slug}`} id={v.slug} className="group flex flex-col gap-3">
      <div className="relative flex aspect-[9/16] items-center justify-center rounded-[18px] sm:rounded-[22px]" style={{ background: v.tone }}>
        <span className="transition-transform group-hover:scale-110">
          <PlayButton size={small ? 44 : 52} />
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[11px] font-bold text-prune-dark sm:text-xs">{v.category}</span>
        <span className="absolute bottom-3 right-3 rounded-lg bg-ink/70 px-2 py-0.5 text-xs font-semibold text-white">{v.duration}</span>
      </div>
      <strong className={`px-1 leading-snug ${small ? "text-sm" : "text-base"}`}>{v.title}</strong>
    </Link>
  );
}

export function CategoryTag({ category, small = false }: { category: string; small?: boolean }) {
  const c = POST_CATEGORIES[category] ?? { bg: "#F4EAF3", fg: "#7A3A6F" };
  return (
    <span className={`whitespace-nowrap rounded-full px-2.5 py-1 font-bold ${small ? "text-[11px]" : "text-xs"}`} style={{ background: c.bg, color: c.fg }}>
      {category}
    </span>
  );
}

export function PostMeta({ p, small = false }: { p: Post; small?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-muted ${small ? "text-xs" : "text-[13px]"}`}>
      {p.date} · <Clock size={14} aria-hidden="true" /> {p.minutes} min de lecture
    </span>
  );
}

export function PostCard({ p }: { p: Post }) {
  return (
    <Link href={`/blog/${p.slug}`} className="flex flex-col gap-3.5 rounded-3xl bg-white p-3.5 transition-shadow hover:shadow-[0_16px_40px_rgba(42,27,36,0.08)]">
      <Placeholder label="[Illustration]" ratio="16 / 10" tone={p.tone} rounded="rounded-2xl" />
      <div className="flex flex-col gap-2.5 px-2 pb-2.5">
        <div>
          <CategoryTag category={p.category} />
        </div>
        <h3 className="text-[19px] font-extrabold leading-tight">{p.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{p.excerpt}</p>
        <PostMeta p={p} />
      </div>
    </Link>
  );
}

export function PostRow({ p }: { p: Post }) {
  return (
    <Link href={`/blog/${p.slug}`} className="flex items-start gap-3.5 rounded-[20px] bg-white p-3">
      <div className="aspect-square w-[92px] shrink-0 rounded-[14px]" style={{ background: p.tone }} />
      <div className="flex min-w-0 flex-col gap-1.5">
        <div>
          <CategoryTag category={p.category} small />
        </div>
        <strong className="text-[15px] leading-snug">{p.title}</strong>
        <span className="text-xs text-muted">{p.minutes} min de lecture</span>
      </div>
    </Link>
  );
}

export { Tag };
