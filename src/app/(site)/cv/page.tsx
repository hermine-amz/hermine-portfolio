import type { Metadata } from "next";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { LANGUAGES, PROFILE, SKILLS, TIMELINE } from "@/data/site";
import { Button, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "CV",
  description: "CV de Hermine Amouzoun, développeuse web & mobile : expérience, formation, compétences.",
};

export default function CvPage() {
  const exp = TIMELINE.filter((s) => s.kind === "Expérience" || s.kind === "Projet perso");
  const edu = TIMELINE.filter((s) => s.kind === "Formation");

  return (
    <>
      <section className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <Eyebrow>CV</Eyebrow>
          <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[52px]">Mon CV.</h1>
          <p className="text-muted">Version web ci-dessous, ou en PDF pour l&apos;imprimer et le partager.</p>
        </div>
        <Button href={PROFILE.cvFile} external icon={<Download size={16} />}>
          Télécharger le PDF
        </Button>
      </section>

      <article className="mx-auto flex w-full max-w-[880px] flex-col gap-9 rounded-[28px] bg-white p-6 shadow-[0_24px_60px_rgba(42,27,36,0.06)] sm:p-12">
        <header className="flex flex-col gap-3 border-b-2 border-line pb-7">
          <h2 className="font-display text-[38px] font-bold leading-none sm:text-[46px]">
            <span className="font-normal italic">{PROFILE.firstName}</span> <span className="italic text-prune">{PROFILE.lastName}</span>
          </h2>
          <strong className="text-lg">{PROFILE.role}</strong>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Mail size={14} /> {PROFILE.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone size={14} /> {PROFILE.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} /> {PROFILE.city}, {PROFILE.country}
            </span>
          </div>
        </header>

        {[
          { title: "Expérience", items: exp },
          { title: "Formation", items: edu },
        ].map((block) => (
          <section key={block.title} className="flex flex-col gap-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-prune">{block.title}</h3>
            {block.items.map((s) => (
              <div key={s.title} className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-6">
                <span className="text-sm font-semibold text-muted">{s.period}</span>
                <div className="flex flex-col gap-1">
                  <strong>{s.title}</strong>
                  <span className="text-sm font-semibold text-prune">{s.place}</span>
                  <p className="text-[15px] leading-relaxed text-muted">{s.desc}</p>
                </div>
              </div>
            ))}
          </section>
        ))}

        <section className="flex flex-col gap-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-prune">Compétences</h3>
          {SKILLS.map((s) => (
            <div key={s.name} className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-6">
              <span className="text-sm font-semibold text-muted">{s.name}</span>
              <span className="text-[15px]">{s.items.join(" · ")}</span>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-prune">Langues</h3>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
            {LANGUAGES.map((l) => (
              <span key={l.name}>
                <strong>{l.name}</strong> <span className="text-muted">· {l.level}</span>
              </span>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
