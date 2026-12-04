import type { Metadata } from "next";
import { PROFILE } from "@/data/site";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Mentions légales", robots: { index: false } };

const BLOCKS = [
  { title: "Éditrice du site", text: `${PROFILE.fullName}, ${PROFILE.role}, ${PROFILE.city} (${PROFILE.country}). Contact : ${PROFILE.email}.` },
  { title: "Hébergement", text: "[Nom de l'hébergeur, adresse, site web — par exemple Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.]" },
  {
    title: "Données personnelles",
    text: "Les informations envoyées via le formulaire de contact servent uniquement à te répondre. Elles ne sont ni revendues ni utilisées à d'autres fins. Tu peux demander leur suppression à tout moment par e-mail.",
  },
  {
    title: "Assistante",
    text: "Les questions posées à l'assistante sont transmises à un service d'IA pour générer la réponse. N'y saisis pas d'informations sensibles.",
  },
  { title: "Cookies", text: "Ce site n'utilise pas de cookies publicitaires. Une simple préférence (intro déjà vue) est gardée dans ton navigateur." },
  { title: "Propriété intellectuelle", text: "Textes, visuels et vidéos de ce site sont la propriété de leur auteure, sauf mention contraire. Les logos cités appartiennent à leurs propriétaires." },
];

export default function MentionsPage() {
  return (
    <>
      <PageIntro eyebrow="Informations" title="Mentions légales." />
      <section className="flex max-w-[760px] flex-col gap-4">
        {BLOCKS.map((b) => (
          <div key={b.title} className="flex flex-col gap-2 rounded-[22px] bg-white p-6">
            <h2 className="text-lg font-extrabold">{b.title}</h2>
            <p className="leading-relaxed text-muted">{b.text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
