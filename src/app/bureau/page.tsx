import type { Metadata } from "next";
import Desktop from "@/components/modes/Desktop";
import Phone from "@/components/modes/Phone";

export const metadata: Metadata = {
  title: "Mode bureau",
  description: "Le portfolio d'Hermine Amouzoun façon ordinateur ou téléphone : projets, vidéos, CV et assistante, comme des applications.",
};

// Une seule adresse : bureau sur ordinateur et tablette, écran d'accueil de téléphone sur mobile.
export default function BureauPage() {
  return (
    <main>
      <h1 className="sr-only">Mode bureau du portfolio d&apos;Hermine Amouzoun</h1>
      <div className="hidden md:block">
        <Desktop />
      </div>
      <div className="md:hidden">
        <Phone />
      </div>
    </main>
  );
}
