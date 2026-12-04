import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/data/site";
import { BlogGrid } from "@/components/Filters";
import { CategoryTag, PostMeta } from "@/components/cards";
import { PageIntro, Placeholder } from "@/components/ui";

export const metadata: Metadata = {
  title: "Blog",
  description: "Tutoriels, retours d'expérience et carnet de sécurité de l'IA : ce que Hermine apprend, elle le partage.",
};

export default function BlogPage() {
  const featured = POSTS[0];
  return (
    <>
      <PageIntro
        eyebrow="Blog"
        title="Ce que j'apprends, je le partage."
        text="Tutoriels, retours d'expérience de mes projets et, depuis peu, mon carnet d'apprentissage en sécurité de l'IA."
      />

      <Link href={`/blog/${featured.slug}`} className="grid gap-5 rounded-[28px] bg-white p-3.5 hover:shadow-[0_16px_40px_rgba(42,27,36,0.08)] md:grid-cols-2 md:gap-8">
        <Placeholder label="[Illustration]" ratio="16 / 10" tone={featured.tone} rounded="rounded-[20px]" />
        <div className="flex flex-col justify-center gap-3.5 px-2 pb-3 md:pr-8">
          <div className="flex gap-2">
            <span className="rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white">À la une</span>
            <CategoryTag category={featured.category} />
          </div>
          <h2 className="text-[24px] font-extrabold leading-tight sm:text-[30px]">{featured.title}</h2>
          <p className="text-base leading-relaxed text-muted">{featured.excerpt}</p>
          <PostMeta p={featured} />
        </div>
      </Link>

      <BlogGrid />

      <section className="flex flex-col items-start gap-4 rounded-[28px] bg-lilac p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
        <div>
          <strong className="block text-[22px] font-extrabold">Un sujet à me proposer ?</strong>
          <span className="text-muted">Une question technique, un retour sur un article : écris-moi.</span>
        </div>
        <Link href="/contact" className="rounded-full bg-prune px-[22px] py-3 font-semibold text-white hover:bg-prune-dark">
          Me contacter
        </Link>
      </section>
    </>
  );
}
