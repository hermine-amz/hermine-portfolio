import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { PROJECTS } from "@/data/site";
import { ToolList } from "@/components/ToolChip";
import { CtaBand, Eyebrow, H2, Placeholder, Tag } from "@/components/ui";

// Toutes les pages sont générées à la compilation : attendre les params ne bloque rien.
export const instant = false;

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.hasCaseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: `${p.title} · Étude de cas`, description: p.summary } : {};
}

const FACTS = [
  { label: "Rôle", value: "Développeuse web & mobile" },
  { label: "Durée", value: "Avril – juillet 2026" },
  { label: "Équipe", value: "[X] personnes" },
  { label: "Plateformes", value: "Android · iOS · Web" },
];

const STEPS = [
  { title: "Scan du QR Code", text: "Chaque table a son QR Code. Le scanner ouvre le formulaire d'avis lié à cet établissement." },
  { title: "Vérification GPS", text: "L'application compare la position du client à celle du restaurant, avec une marge adaptée à l'intérieur." },
  { title: "Avis publié", text: "Si le client est bien sur place, l'avis est accepté. Sinon, il est refusé avec un message clair." },
];

const RESULTS = [
  { value: "[X] %", label: "de faux avis bloqués" },
  { value: "[X] s", label: "pour laisser un avis" },
  { value: "[X]", label: "établissements pilotes" },
];

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug && x.hasCaseStudy);
  if (!p) notFound();

  return (
    <>
      <section className="flex flex-col gap-6">
        <Link href="/projets" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-muted hover:text-prune">
          <ArrowLeft size={16} /> Tous les projets
        </Link>
        <div className="flex flex-wrap gap-2">
          <Tag>Étude de cas</Tag>
          <Tag bg="#FFFFFF">{p.category}</Tag>
        </div>
        <h1 className="max-w-[860px] text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[52px] sm:leading-[1.06]">{p.title}</h1>
        <p className="max-w-[720px] text-base leading-relaxed text-muted sm:text-lg">{p.summary}</p>
        <span className="text-sm font-semibold text-prune">{p.context}</span>
      </section>

      <section className="flex flex-col gap-5">
        <Placeholder label="[Capture principale de l'application]" ratio="16 / 9" tone="#FFFFFF" />
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {FACTS.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 rounded-[22px] bg-white p-5">
              <dt className="text-[13px] font-semibold text-muted">{f.label}</dt>
              <dd className="text-base font-bold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col gap-3">
          <Eyebrow>Le problème</Eyebrow>
          <H2>Les faux avis tuent la confiance.</H2>
        </div>
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          N&apos;importe qui peut noter un restaurant sans y avoir mis les pieds. Résultat : des notes gonflées ou sabotées, et des clients qui ne savent
          plus quoi croire. L&apos;objectif : n&apos;accepter que les avis de personnes réellement présentes, sans rendre l&apos;expérience pénible.
        </p>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <Eyebrow>La solution</Eyebrow>
          <H2>Deux preuves de présence, trois étapes.</H2>
        </div>
        <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-3 rounded-[22px] bg-white p-6">
              <span className="font-display text-[40px] italic leading-none text-prune">{i + 1}</span>
              <strong className="text-lg">{s.title}</strong>
              <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-3 gap-3 md:gap-5">
          {["[Écran scan]", "[Écran vérification]", "[Écran avis publié]"].map((l) => (
            <Placeholder key={l} label={l} ratio="9 / 19" tone="#E8DCE6" />
          ))}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col gap-3">
          <Eyebrow>Le défi technique</Eyebrow>
          <H2>Le GPS ment en intérieur.</H2>
        </div>
        <div className="flex flex-col gap-4 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            Entre les murs, la précision du GPS chute à plusieurs dizaines de mètres. Une règle trop stricte bloque les vrais clients ; trop souple, elle
            laisse passer les fraudeurs.
          </p>
          <ul className="flex flex-col gap-2.5">
            {[
              "Rayon de tolérance calculé selon la précision renvoyée par l'appareil",
              "Le QR Code sert de seconde preuve quand le GPS hésite",
              "Vérification refaite côté serveur (API Laravel), jamais seulement dans l'app",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-ink">
                <Check size={20} className="mt-1 shrink-0 text-prune" aria-hidden="true" />
                <span className="text-base">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <Eyebrow>Résultats</Eyebrow>
          <H2>Ce que ça a changé.</H2>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {RESULTS.map((r) => (
            <div key={r.label} className="flex flex-col gap-1 rounded-[22px] bg-white p-7">
              <strong className="font-display text-[48px] italic leading-none text-prune">{r.value}</strong>
              <span className="text-[15px] text-muted">{r.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-[28px] bg-white p-6 sm:p-9">
        <Eyebrow>Stack</Eyebrow>
        <ToolList names={p.stack} />
        <p className="text-[15px] leading-relaxed text-muted">
          <strong className="text-ink">Ce que j&apos;en retiens :</strong> une règle métier simple (« le client est-il là ? ») cache souvent un vrai problème
          technique. Tester sur le terrain, dans de vrais restaurants, a tout changé.
        </p>
      </section>

      <CtaBand />
    </>
  );
}
