import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/Filters";
import { CtaBand, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projets",
  description: "Applications web et mobiles, automatisations : ce que Hermine Amouzoun a construit, en entreprise et en projet personnel.",
};

export default function ProjetsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Projets"
        title="Ce que j'ai construit."
        text="Des applications web et mobiles livrées en entreprise, des projets indépendants en production et des automatisations qui font gagner des heures."
      />
      <ProjectsGrid />
      <CtaBand />
    </>
  );
}
