import type { Metadata } from "next";
import { VIDEO_METHOD, VIDEO_TOOLS } from "@/data/site";
import { VideosGrid } from "@/components/Filters";
import { ToolList } from "@/components/ToolChip";
import { CtaBand, PageIntro, SectionHead } from "@/components/ui";
import { PlayButton } from "@/components/cards";

export const metadata: Metadata = {
  title: "Vidéos",
  description: "Publicités produit, démos d'application et tutoriels : des vidéos qui font connaître les produits.",
};

export default function VideosPage() {
  return (
    <>
      <PageIntro
        eyebrow="Vidéos"
        title="Des vidéos qui font connaître les produits."
        text="Publicités, démos d'application, tutoriels : des formats courts pensés pour arrêter le scroll et donner envie d'essayer."
      />

      <section className="relative flex aspect-[4/5] max-h-[560px] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-6 text-white sm:aspect-video sm:rounded-[28px] sm:p-9">
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <PlayButton size={72} />
        </span>
        <div className="relative">
          <span className="text-[13px] font-semibold text-rose">À la une · 0:30</span>
          <strong className="block max-w-[560px] text-2xl font-extrabold leading-tight sm:text-[30px]">[Titre de ta meilleure vidéo]</strong>
        </div>
      </section>

      <VideosGrid />

      <section className="flex flex-col gap-8">
        <SectionHead eyebrow="Méthode" title="De l'idée à la vidéo publiée." />
        <ol className="grid gap-4 md:grid-cols-4 md:gap-5">
          {VIDEO_METHOD.map((m) => (
            <li key={m.n} className="flex flex-col gap-3 rounded-[22px] bg-white p-6">
              <span className="font-display text-[36px] italic leading-none text-prune">{m.n}</span>
              <strong className="text-lg">{m.title}</strong>
              <p className="text-[15px] leading-relaxed text-muted">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-4 rounded-[28px] bg-white p-6 sm:p-9">
        <strong className="text-[22px] font-extrabold">Mes outils</strong>
        <ToolList names={VIDEO_TOOLS} />
      </section>

      <CtaBand title="Besoin d'une vidéo ?" text="Publicité, démo ou tutoriel : décris ton produit, je te propose un format." />
    </>
  );
}
