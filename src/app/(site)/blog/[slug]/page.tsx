import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { POSTS, PROFILE } from "@/data/site";
import { CategoryTag, PostMeta, PostRow } from "@/components/cards";
import { Placeholder } from "@/components/ui";

// Toutes les pages sont générées à la compilation : attendre les params ne bloque rien.
export const instant = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

// Contenu provisoire : chaque article aura son propre texte (MDX) plus tard.
const SECTIONS = [
  { id: "contexte", title: "Le contexte" },
  { id: "approche", title: "Mon approche" },
  { id: "code", title: "Le code" },
  { id: "pieges", title: "Les pièges à éviter" },
  { id: "conclusion", title: "Ce que j'en retiens" },
];

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = POSTS.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <header className="mx-auto flex w-full max-w-[760px] flex-col gap-5">
        <Link href="/blog" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-muted hover:text-prune">
          <ArrowLeft size={16} /> Tous les articles
        </Link>
        <div>
          <CategoryTag category={p.category} />
        </div>
        <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[46px]">{p.title}</h1>
        <p className="text-lg leading-relaxed text-muted">{p.excerpt}</p>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-line text-sm font-bold text-prune" aria-hidden="true">
            HA
          </span>
          <div className="flex flex-col">
            <strong className="text-sm">{PROFILE.fullName}</strong>
            <PostMeta p={p} small />
          </div>
        </div>
      </header>

      <Placeholder label="[Illustration de l'article]" ratio="16 / 8" tone={p.tone} className="mx-auto w-full max-w-[1000px]" />

      <div className="mx-auto grid w-full max-w-[1000px] gap-10 md:grid-cols-[200px_1fr]">
        <nav aria-label="Sommaire" className="h-fit md:sticky md:top-28">
          <strong className="mb-3 block text-[13px] font-semibold uppercase tracking-wide text-muted">Sommaire</strong>
          <ol className="flex flex-col gap-2 border-l-2 border-line pl-4 text-[15px]">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-muted hover:text-prune">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="flex flex-col gap-5 text-[17px] leading-[1.75] text-ink/90">
          {SECTIONS.map((s, i) => (
            <section key={s.id} id={s.id} className="flex scroll-mt-28 flex-col gap-4">
              <h2 className="text-[26px] font-extrabold leading-tight text-ink">{s.title}</h2>
              <p>[Texte de l&apos;article à rédiger. Paragraphe d&apos;introduction de la section « {s.title} ».]</p>
              {i === 2 && (
                <pre className="overflow-x-auto rounded-2xl bg-ink p-5 font-mono text-sm leading-relaxed text-white">
                  <code>{`// [Extrait de code]\nfunction exemple() {\n  return "à remplacer";\n}`}</code>
                </pre>
              )}
              {i === 3 && (
                <blockquote className="rounded-2xl border-l-4 border-prune bg-lilac px-5 py-4 text-ink">
                  [Encadré : le conseil le plus important de l&apos;article.]
                </blockquote>
              )}
            </section>
          ))}
        </article>
      </div>

      <section className="flex flex-col gap-6">
        <strong className="text-[26px] font-extrabold">À lire ensuite</strong>
        <div className="grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <PostRow key={o.slug} p={o} />
          ))}
        </div>
      </section>
    </>
  );
}
