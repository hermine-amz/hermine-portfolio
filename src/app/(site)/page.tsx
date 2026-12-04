import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { PROFILE, POSTS, TIMELINE, VIDEOS, KIND_STYLE } from "@/data/site";
import { CotonouTime, Greeting, RotatingWord } from "@/components/home/Live";
import ProjectsScroll from "@/components/home/ProjectsScroll";
import Certifications from "@/components/home/Certifications";
import GitHubGraph from "@/components/home/GitHubGraph";
import { CtaBand, SectionHead } from "@/components/ui";
import { VideoCard } from "@/components/cards";

const PARCOURS = TIMELINE.filter((s) => s.kind !== "Objectif").slice(0, 4);

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="-mt-3 grid grid-cols-2 gap-3 sm:-mt-6 md:grid-cols-4 md:gap-5">
        <div className="col-span-2 flex min-h-[260px] flex-col justify-between gap-5 rounded-3xl bg-white p-6 sm:gap-7 sm:rounded-[28px] sm:p-9">
          <div className="flex flex-col gap-3.5">
            <h1 className="flex flex-col gap-1.5">
              <span className="text-[17px] font-medium leading-relaxed text-soft sm:text-[19px]">
                <Greeting />, je suis
              </span>
              <span className="font-display text-[44px] font-bold leading-[1.02] tracking-[-0.01em] sm:text-[62px]">
                <span className="font-normal italic">{PROFILE.firstName}</span>{" "}
                <span className="italic tracking-[0.02em] text-prune">{PROFILE.lastName}</span>
              </span>
            </h1>
            <p className="text-[17px] font-medium leading-relaxed sm:text-[19px]">{PROFILE.tagline}</p>
          </div>
          <p className="text-base text-muted sm:text-[17px]">
            Je cherche constamment à <RotatingWord />
          </p>
          <Link
            href="/a-propos#parcours"
            className="inline-flex items-center gap-2 self-start rounded-full border-[1.5px] border-dashed border-rose px-3.5 py-[7px] text-sm font-semibold text-muted hover:border-prune hover:text-prune"
          >
            <i className="h-2 w-2 rounded-full border-2 border-prune" aria-hidden="true" />
            <span className="whitespace-nowrap">
              <span className="hidden sm:inline">Objectif : {PROFILE.goal}&nbsp;→</span>
              <span className="sm:hidden">Objectif : la sécurité de l&apos;IA&nbsp;→</span>
            </span>
          </Link>
        </div>
        <div className="flex min-h-[200px] items-center justify-center rounded-3xl bg-line text-sm text-muted sm:min-h-[260px] sm:rounded-[28px]">
          [Ta photo]
        </div>
        <div className="flex flex-col justify-between gap-4 rounded-3xl bg-white p-5 sm:rounded-[28px] sm:p-7">
          <span className="flex items-center gap-2 text-[13px] font-semibold text-muted">
            <i className="h-2 w-2 rounded-full bg-prune" aria-hidden="true" />
            Basée à
          </span>
          <div>
            <strong className="block text-[22px] font-extrabold leading-tight sm:text-[30px]">
              {PROFILE.city}, <span className="text-prune">{PROFILE.country}</span>
            </strong>
            <span className="block text-sm text-muted sm:text-[15px]">
              <CotonouTime /> · GMT+1
            </span>
            <Link
              href="/contact"
              className="mt-3.5 flex w-full items-center gap-1.5 border-t-[1.5px] border-line pt-3 text-[15px] font-bold text-prune hover:text-prune-dark sm:text-base"
            >
              Ouverte aux opportunités <ArrowRight size={16} strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Vidéo de présentation ---------- */}
      <section>
        <div className="relative flex aspect-[4/5] max-h-[560px] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-6 text-white sm:aspect-video sm:rounded-[28px] sm:p-9">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-sm opacity-70">
            [Boucle vidéo motion 6 s — muette, en lecture auto]
          </span>
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[13px] font-semibold text-rose">Présentation · 1 min</span>
              <strong className="block max-w-[520px] text-2xl font-extrabold leading-tight sm:text-[30px]">
                Ton produit est génial. Encore faut-il qu&apos;on le voie.
              </strong>
            </div>
            <Link href="/videos" className="flex items-center gap-2.5 rounded-full bg-white px-[22px] py-3.5 text-[15px] font-bold text-ink hover:text-prune">
              <Play size={14} fill="currentColor" strokeWidth={0} />
              Voir la vidéo complète avec le son
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Projets ---------- */}
      <section className="flex flex-col gap-8">
        <SectionHead eyebrow="Projets" title="Ce que j'ai construit." href="/projets" linkLabel="Tous les projets" />
        <ProjectsScroll />
      </section>

      {/* ---------- Parcours ---------- */}
      <section className="flex flex-col gap-8">
        <SectionHead eyebrow="Parcours" title="Expérience & formation." href="/a-propos#parcours" linkLabel="Voir mon parcours complet" />
        <div className="relative grid grid-cols-1 gap-4 pl-8 md:grid-cols-4 md:gap-5 md:pl-0 md:pt-[34px]">
          <div className="absolute bottom-0 left-[10px] top-0 w-[3px] rounded bg-rose md:left-[11px] md:right-0 md:top-[10px] md:h-[3px] md:w-auto" aria-hidden="true" />
          <div className="absolute left-[10px] top-0 h-[62%] w-[3px] rounded bg-prune md:left-[11px] md:top-[10px] md:h-[3px] md:w-[62%]" aria-hidden="true" />
          {PARCOURS.map((e) => (
            <div key={e.title} className="relative flex flex-col gap-2 rounded-[22px] bg-white p-[22px]">
              <span
                className="absolute -left-[30px] top-6 h-[22px] w-[22px] rounded-full border-[5px] border-cloud bg-prune md:-top-[34px] md:left-0"
                aria-hidden="true"
              />
              <div>
                <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: KIND_STYLE[e.kind].bg, color: KIND_STYLE[e.kind].fg }}>
                  {e.kind}
                </span>
              </div>
              <span className="text-[13px] font-semibold text-muted">{e.period.replace(" · En cours", "")}</span>
              <strong className="text-[17px] leading-snug">{e.short ?? e.title}</strong>
              <span className="text-sm font-semibold text-prune">{e.place.split(" · ")[0]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Vidéos ---------- */}
      <section className="flex flex-col gap-8">
        <SectionHead eyebrow="Vidéos" title="Des vidéos qui font connaître les produits." href="/videos" linkLabel="Toutes les vidéos" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4 md:gap-5">
          {VIDEOS.slice(0, 4).map((v) => (
            <VideoCard key={v.slug} v={v} />
          ))}
        </div>
      </section>

      {/* ---------- Certifications ---------- */}
      <section className="flex flex-col gap-7">
        <SectionHead eyebrow="Certifications" title="Formée et vérifiée." />
        <Certifications />
      </section>

      <GitHubGraph />

      {/* ---------- Blog ---------- */}
      <section className="flex flex-col gap-8">
        <SectionHead eyebrow="Blog" title="Ce que j'apprends, je le partage." href="/blog" linkLabel="Tous les articles" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {POSTS.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="flex flex-col gap-2.5 rounded-[22px] bg-white p-6 hover:shadow-[0_16px_40px_rgba(42,27,36,0.08)]">
              <span className="text-[13px] font-semibold text-prune">{p.category}</span>
              <strong className="text-lg leading-snug">{p.title}</strong>
              <span className="text-[13px] text-muted">{p.minutes} min de lecture</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
