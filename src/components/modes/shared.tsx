import type { ComponentType, CSSProperties, ReactNode } from "react";
import { BookOpen, Clapperboard, FileText, Folder, House, LogOut, Mail, MessageCircle, ShieldCheck, User } from "lucide-react";
import { PROFILE, SKILLS, TIMELINE } from "@/data/site";

/* ---------- Logos de services (autorisés pour pointer vers le service) ---------- */
export function GitHubGlyph({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}
export function LinkedInGlyph({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
    </svg>
  );
}
export function WhatsAppGlyph({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.05-1.33A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.2 15.25l-.3-.18-3 .79.8-2.9-.2-.31A8.2 8.2 0 0 1 12 3.8zm-3.3 4.1c-.2 0-.5.07-.77.37-.26.3-1 1-1 2.4s1.03 2.78 1.17 2.97c.15.2 2 3.2 4.95 4.36 2.45.97 2.95.78 3.48.73.53-.05 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.34-.29-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.2.29-.75.94-.92 1.14-.17.2-.34.22-.63.07-.29-.15-1.23-.45-2.35-1.45-.87-.77-1.45-1.73-1.62-2.02-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.65-1.6-.9-2.18-.23-.56-.47-.48-.65-.49z" />
    </svg>
  );
}

/* ---------- Icônes d'apps (dessins originaux : dégradé + pictogramme) ---------- */
type Glyph = ComponentType<{ size?: number; strokeWidth?: number }>;
export type AppId = "accueil" | "projets" | "videos" | "blog" | "apropos" | "contact" | "cv" | "objectif" | "assistante" | "github" | "linkedin" | "whatsapp" | "quitter";

export const APPS: Record<AppId, { label: string; top: string; bottom: string; glyph?: Glyph; brand?: ComponentType<{ size: number }>; brandScale?: number; fg?: string }> = {
  accueil: { label: "Accueil", glyph: House, top: "#C07AB3", bottom: "#8A3F7D" },
  projets: { label: "Projets", glyph: Folder, top: "#6FB2F2", bottom: "#2F78D0" },
  videos: { label: "Vidéos", glyph: Clapperboard, top: "#F48AA2", bottom: "#D1456A" },
  blog: { label: "Blog", glyph: BookOpen, top: "#FFC46B", bottom: "#EE8F1F" },
  apropos: { label: "À propos", glyph: User, top: "#B98BE0", bottom: "#7E4FB8" },
  contact: { label: "Contact", glyph: Mail, top: "#6FD3A8", bottom: "#239466" },
  cv: { label: "CV", glyph: FileText, top: "#FF8A7A", bottom: "#D9443A" },
  objectif: { label: "Objectif", glyph: ShieldCheck, top: "#9C8CF0", bottom: "#5B48C9" },
  assistante: { label: "Assistante", glyph: MessageCircle, top: "#4A3A44", bottom: "#2A1B24" },
  github: { label: "GitHub", brand: GitHubGlyph, brandScale: 0.52, top: "#3A3036", bottom: "#1B1418" },
  linkedin: { label: "LinkedIn", brand: LinkedInGlyph, brandScale: 0.46, top: "#2B8BE0", bottom: "#0A66C2" },
  whatsapp: { label: "WhatsApp", brand: WhatsAppGlyph, brandScale: 0.55, top: "#5FE07F", bottom: "#1EAE4A" },
  quitter: { label: "Quitter", glyph: LogOut, top: "#FFFFFF", bottom: "#F1E6EE", fg: "#9A4F8C" },
};

export function AppTile({ id, size = 60, shadow = true, style }: { id: AppId; size?: number; shadow?: boolean; style?: CSSProperties }) {
  const a = APPS[id];
  const G = a.glyph;
  const B = a.brand;
  return (
    <span
      className="flex shrink-0 items-center justify-center"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.235),
        background: `linear-gradient(180deg, ${a.top}, ${a.bottom})`,
        color: a.fg ?? "#FFFFFF",
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -1px 0 rgba(0,0,0,0.12)${shadow ? ", 0 6px 14px rgba(42,27,36,0.22)" : ""}`,
        ...style,
      }}
      aria-hidden="true"
    >
      {G ? <G size={Math.round(size * 0.48)} strokeWidth={2} /> : B ? <B size={Math.round(size * (a.brandScale ?? 0.5))} /> : null}
    </span>
  );
}

export const EXTERNAL: Partial<Record<AppId, string>> = {
  github: PROFILE.links.github,
  linkedin: PROFILE.links.linkedin,
  whatsapp: PROFILE.whatsapp,
};

/* ---------- Fond d'écran « dunes » prune ---------- */
export function Wallpaper({ vertical = false }: { vertical?: boolean }) {
  const v = (a: number, b: number) => (vertical ? a : b);
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: "linear-gradient(175deg, #F6E3F0 0%, #E3B9D8 35%, #B576A8 70%, #7A3A6F 100%)" }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={`M0 ${v(48, 55)} C 20 ${v(40, 45)}, 35 ${v(60, 62)}, 55 ${v(50, 52)} S 85 ${v(38, 40)}, 100 ${v(47, 50)} V100 H0z`} fill="#D7A3CB" opacity="0.55" />
        <path d={`M0 ${v(62, 68)} C 25 ${v(55, 60)}, 45 ${v(74, 76)}, 65 ${v(64, 66)} S 90 ${v(56, 58)}, 100 ${v(63, 66)} V100 H0z`} fill="#B270A5" opacity="0.6" />
        <path d={`M0 ${v(77, 82)} C 30 ${v(70, 76)}, 50 ${v(88, 90)}, 72 ${v(79, 82)} S 92 ${v(74, 76)}, 100 ${v(78, 80)} V100 H0z`} fill="#8A4580" opacity="0.7" />
        <path d={`M0 ${v(90, 93)} C 30 ${v(85, 88)}, 60 ${v(97, 98)}, 100 ${v(88, 90)} V100 H0z`} fill="#5E2A55" opacity="0.75" />
      </svg>
      <div
        className="absolute rounded-full"
        style={{
          left: vertical ? "12%" : "62%",
          top: vertical ? "14%" : "12%",
          width: vertical ? 120 : 180,
          height: vertical ? 120 : 180,
          background: "radial-gradient(circle, rgba(255,240,250,0.9), rgba(255,240,250,0) 70%)",
        }}
      />
    </div>
  );
}

export const GLASS = "bg-white/60 backdrop-blur-[24px] backdrop-saturate-[1.6]";

/* ---------- Nom en Playfair ---------- */
export function Name({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-bold leading-[1.1] ${className}`}>
      <span className="font-normal italic">{PROFILE.firstName}</span> <span className="italic text-prune">{PROFILE.lastName}</span>
    </span>
  );
}

/* ---------- Feuille de CV (format A4) ---------- */
function Sec({ children, size }: { children: ReactNode; size: string }) {
  return (
    <span className="block border-b border-line pb-[3px] font-extrabold uppercase tracking-[0.12em] text-prune" style={{ fontSize: size }}>
      {children}
    </span>
  );
}

export function CvSheet({ scale = 1 }: { scale?: number }) {
  const px = (n: number) => `${(n * scale).toFixed(1)}px`;
  const exp = TIMELINE.filter((s) => s.kind === "Expérience" || s.kind === "Projet perso");
  const edu = TIMELINE.filter((s) => s.kind === "Formation");
  return (
    <div className="flex aspect-[1/1.414] w-full flex-col bg-white text-[#1E1418]" style={{ padding: px(26), gap: px(10) }}>
      <div className="flex items-end justify-between border-b-2 border-prune" style={{ paddingBottom: px(10) }}>
        <div className="flex flex-col gap-[3px]">
          <span className="font-display font-bold leading-none" style={{ fontSize: px(22) }}>
            <span className="font-normal italic">{PROFILE.firstName}</span> <span className="italic text-prune">{PROFILE.lastName}</span>
          </span>
          <span className="font-bold" style={{ fontSize: px(9) }}>Développeuse Full-Stack &amp; Mobile</span>
        </div>
        <div className="text-right leading-[1.5] text-[#5A4752]" style={{ fontSize: px(6.5) }}>
          {PROFILE.email}
          <br />
          {PROFILE.phone}
          <br />
          {PROFILE.city}, {PROFILE.country}
        </div>
      </div>
      <p className="leading-[1.5] text-[#5A4752]" style={{ fontSize: px(7) }}>
        {PROFILE.tagline}
      </p>
      <div className="grid grid-cols-[1.5fr_1fr]" style={{ gap: px(14) }}>
        <div className="flex flex-col" style={{ gap: px(7) }}>
          <Sec size={px(7)}>Expériences</Sec>
          {exp.map((s) => (
            <div key={s.title} className="flex flex-col gap-[2px]">
              <span className="font-bold" style={{ fontSize: px(8) }}>{s.short ?? s.title}</span>
              <span className="font-semibold text-prune" style={{ fontSize: px(7) }}>{s.place} · {s.period.replace(" · En cours", "")}</span>
              <span className="leading-[1.45] text-[#5A4752]" style={{ fontSize: px(6.5) }}>{s.desc}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col" style={{ gap: px(7) }}>
          <Sec size={px(7)}>Formation</Sec>
          {edu.map((s) => (
            <div key={s.title} className="flex flex-col gap-[2px]">
              <span className="font-bold leading-[1.3]" style={{ fontSize: px(7.5) }}>{s.title}</span>
              <span className="text-[#5A4752]" style={{ fontSize: px(6.5) }}>{s.place} · {s.period}</span>
            </div>
          ))}
          <Sec size={px(7)}>Compétences</Sec>
          {SKILLS.map((s) => (
            <span key={s.name} className="leading-[1.45] text-[#5A4752]" style={{ fontSize: px(6.5) }}>
              <strong className="text-[#1E1418]">{s.name} :</strong> {s.items.join(", ")}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Objectif.txt ---------- */
export const OBJECTIF = `Objectif : sécurité de l'IA
—————————————————————

[x] Licence AIP · ENEAM
[x] Stage pro · Cashless Africa
[ ] Bases en cybersécurité
    réseau, Linux, web
[ ] OWASP Top 10 pour les LLM
[ ] Prompt injection et
    fuite de données
[ ] Évaluer et sécuriser
    des modèles`;

/* ---------- Envoi du formulaire de contact ---------- */
export async function sendContact(data: { name: string; email: string; message: string; reason: string }) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) throw new Error(json.error ?? "Envoi impossible.");
}
