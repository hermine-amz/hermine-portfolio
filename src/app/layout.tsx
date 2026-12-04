import type { Metadata } from "next";
import { JetBrains_Mono, Noto_Serif, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Intro from "@/components/Intro";
import { INTRO_SCRIPT } from "@/components/intro-script";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin", "latin-ext"] });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  weight: ["400", "700"],
});
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "600"] });
// Pour les lettres fon (ǎ, ɖ) absentes de Playfair : chargée seulement si besoin.
const notoSerif = Noto_Serif({ variable: "--font-noto-serif", subsets: ["latin-ext"], style: ["italic"], weight: ["400"], preload: false });

export const metadata: Metadata = {
  title: {
    default: "Hermine Amouzoun · Développeuse web & mobile",
    template: "%s · Hermine Amouzoun",
  },
  description:
    "Développeuse web & mobile à Cotonou : je conçois des sites et des applications fiables et évolutifs, et je crée les vidéos qui leur trouvent des utilisateurs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      // Le script d'intro ajoute data-intro avant l'affichage : attribut volontairement différent du serveur.
      suppressHydrationWarning
      className={`${jakarta.variable} ${playfair.variable} ${jetbrains.variable} ${notoSerif.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="min-h-dvh">
        <Intro />
        {children}
      </body>
    </html>
  );
}
