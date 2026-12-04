import type { Metadata } from "next";
import { Download } from "lucide-react";
import { LANGUAGES, PROFILE, SKILLS } from "@/data/site";
import Timeline from "@/components/Timeline";
import { ToolList } from "@/components/ToolChip";
import { Button, CtaBand, Eyebrow, H2, SectionHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "À propos",
  description: "Parcours, compétences et langues de Hermine Amouzoun, développeuse web & mobile basée à Cotonou.",
};

export default function AProposPage() {
  return (
    <>
      <section className="grid gap-5 md:grid-cols-[1.4fr_1fr] md:gap-8">
        <div className="flex flex-col gap-4">
          <Eyebrow>À propos</Eyebrow>
          <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[52px] sm:leading-[1.06]">
            Je construis, j&apos;automatise, et je fais connaître.
          </h1>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            Je suis {PROFILE.fullName}, développeuse web &amp; mobile à {PROFILE.city}. Je conçois des applications fiables, j&apos;automatise ce qui peut
            l&apos;être, et je crée les vidéos qui donnent envie d&apos;essayer un produit.
          </p>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            Ma prochaine étape : <strong className="text-ink">{PROFILE.goal}</strong>. Je commence par des bases solides en cybersécurité, et je partage ce
            que j&apos;apprends sur le blog.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/contact">Me contacter</Button>
            <Button href="/cv" variant="outline" icon={<Download size={16} />}>
              Mon CV
            </Button>
          </div>
        </div>
        <div className="flex min-h-[320px] items-center justify-center rounded-[28px] bg-line text-sm text-muted">[Ta photo]</div>
      </section>

      <section id="parcours" className="flex scroll-mt-28 flex-col gap-8">
        <SectionHead eyebrow="Parcours" title="Expérience & formation." />
        <Timeline />
      </section>

      <section className="flex flex-col gap-8">
        <SectionHead eyebrow="Compétences" title="Ce que je sais faire." />
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {SKILLS.map((s) => (
            <div key={s.name} className="flex flex-col gap-4 rounded-[22px] bg-white p-6">
              <strong className="text-lg">{s.name}</strong>
              <ToolList names={s.items} />
            </div>
          ))}
          <div className="flex flex-col gap-4 rounded-[22px] bg-white p-6">
            <strong className="text-lg">Langues</strong>
            <ul className="flex flex-col gap-2.5">
              {LANGUAGES.map((l) => (
                <li key={l.name} className="flex items-baseline justify-between gap-3 border-b border-line pb-2.5 last:border-0">
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-sm text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-[28px] bg-white p-6 sm:p-9">
        <Eyebrow>En dehors du code</Eyebrow>
        <H2>[Ce qui t&apos;anime en dehors du travail.]</H2>
        <p className="text-base leading-relaxed text-muted">[Une ou deux phrases sur toi : passions, engagements, ce qui te rend unique.]</p>
      </section>

      <CtaBand title="Travaillons ensemble." />
    </>
  );
}
