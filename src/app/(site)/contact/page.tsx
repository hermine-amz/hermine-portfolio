import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FAQ, PROFILE } from "@/data/site";
import ContactForm from "@/components/ContactForm";
import { PageIntro, SectionHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Un projet d'application, d'automatisation ou de vidéo ? Écris à Hermine Amouzoun : réponse sous 24 h.",
};

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.31l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.98 6.68 2.77a9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.78.7.68 5.8.68 12.07c0 2 .52 3.96 1.52 5.68L.58 23.7l6.08-1.6a11.35 11.35 0 0 0 5.38 1.37h.01c6.26 0 11.36-5.1 11.36-11.37 0-3.04-1.18-5.89-3.32-8.04z" />
    </svg>
  );
}

export default function ContactPage() {
  const cards = [
    { icon: <Mail size={18} />, label: "E-mail", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: <WhatsAppIcon />, label: "WhatsApp", value: PROFILE.phone, href: PROFILE.whatsapp, external: true },
    { icon: <Phone size={18} />, label: "Téléphone", value: PROFILE.phone, href: PROFILE.phoneHref },
    { icon: <MapPin size={18} />, label: "Basée à", value: `${PROFILE.city}, ${PROFILE.country} · GMT+1` },
  ];

  return (
    <>
      <PageIntro eyebrow="Contact" title="Parlons de ton projet." text="Application, automatisation ou vidéo : décris ton besoin en quelques lignes, je te réponds rapidement.">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold">
          <Clock size={16} className="text-prune" /> Réponse sous {PROFILE.responseTime}
        </span>
      </PageIntro>

      <section className="grid gap-5 md:grid-cols-[1.5fr_1fr] md:gap-8">
        <ContactForm />
        <div className="flex flex-col gap-3">
          {cards.map((c) => {
            const body = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lilac text-prune">{c.icon}</span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[13px] font-semibold text-muted">{c.label}</span>
                  <strong className="break-words text-[15px]">{c.value}</strong>
                </span>
              </>
            );
            const cls = "flex items-center gap-3.5 rounded-[20px] bg-white p-4";
            return c.href ? (
              <a key={c.label} href={c.href} className={`${cls} hover:text-prune`} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {body}
              </a>
            ) : (
              <div key={c.label} className={cls}>
                {body}
              </div>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <SectionHead eyebrow="Questions fréquentes" title="Avant de m'écrire." />
        <div className="flex flex-col gap-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-[20px] bg-white p-5 sm:p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold">
                {f.q}
                <span className="text-2xl leading-none text-prune transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
