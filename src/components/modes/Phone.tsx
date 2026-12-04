"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUp, ChevronLeft, ChevronRight, Download, FileText, Heart, Mail, MessageCircle, Phone as PhoneIcon, Play, Search, Send, Share, Volume2, VolumeX, X } from "lucide-react";
import { LANGUAGES, POSTS, PROFILE, PROJECTS, TIMELINE, VIDEOS, CONTACT_REASONS, type Project } from "@/data/site";
import { SUGGESTIONS, useChat } from "@/components/useChat";
import { useMailForm } from "@/components/modes/DesktopApps";
import { APPS, AppTile, CvSheet, EXTERNAL, GLASS, Name, OBJECTIF, Wallpaper, WhatsAppGlyph, type AppId } from "@/components/modes/shared";

const DARK = "#1E1418";
type Screen = "projets" | "videos" | "blog" | "apropos" | "cv" | "objectif" | "contact" | "assistante" | "recherche";

function subscribe(cb: () => void) {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
}
const fTime = new Intl.DateTimeFormat("fr-FR", { timeZone: PROFILE.timezone, hour: "2-digit", minute: "2-digit" });
const fDay = new Intl.DateTimeFormat("fr-FR", { timeZone: PROFILE.timezone, weekday: "long", day: "numeric", month: "short" });

const projectHref = (p: Project) => (p.hasCaseStudy ? `/projets/${p.slug}` : (p.link ?? "/projets"));

/* ---------- Briques iOS ---------- */
function Nav({ onBack, right }: { onBack: () => void; right?: ReactNode }) {
  return (
    <div className="flex h-10 shrink-0 items-center justify-between text-base text-prune">
      <button type="button" onClick={onBack} className="-ml-1.5 inline-flex items-center gap-0.5">
        <ChevronLeft size={24} strokeWidth={2.4} /> Accueil
      </button>
      <span className="flex gap-[18px]">{right}</span>
    </div>
  );
}
const Title = ({ children }: { children: ReactNode }) => <h1 className="text-[34px] font-extrabold tracking-[-0.02em]" style={{ color: DARK }}>{children}</h1>;
const Group = ({ children }: { children: ReactNode }) => <div className="overflow-hidden rounded-2xl bg-white [&>*+*]:border-t [&>*+*]:border-[#EDE3EA]">{children}</div>;
const Chev = () => <ChevronRight size={16} strokeWidth={2.4} className="ml-auto shrink-0 text-[#C4B5BF]" aria-hidden="true" />;
function Segmented({ items, value, onChange }: { items: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex shrink-0 rounded-[10px] bg-[#E9E1E7] p-0.5" role="group">
      {items.map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={value === t}
          onClick={() => onChange(t)}
          className={`flex-1 rounded-lg py-1.5 text-[13px] font-semibold ${value === t ? "bg-white text-[#1E1418] shadow-[0_1px_3px_rgba(0,0,0,0.12)]" : "text-[#5A4752]"}`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
function Page({ children, bg = "#F4F0F3" }: { children: ReactNode; bg?: string }) {
  return (
    <div className="flex h-full flex-col gap-3.5 overflow-y-auto px-[18px] pb-10 pt-[max(14px,env(safe-area-inset-top))]" style={{ background: bg }}>
      {children}
    </div>
  );
}

/* =================== Écrans =================== */
const PROJ_FILTERS: Record<string, string | null> = { Tous: null, Web: "Web", Mobile: "Mobile", Auto: "Automatisation" };
const TONES = ["#E8DCE6", "#F4EAF3", "#EFE7EE", "#DDBFD8", "#F4EAF3", "#E8DCE6"];

function ProjetsScreen({ back }: { back: () => void }) {
  const [f, setF] = useState("Tous");
  const list = PROJECTS.filter((p) => !PROJ_FILTERS[f] || p.filters.includes(PROJ_FILTERS[f]!));
  return (
    <Page>
      <Nav onBack={back} />
      <Title>Projets</Title>
      <Segmented items={Object.keys(PROJ_FILTERS)} value={f} onChange={setF} />
      <Group>
        {list.map((p) => {
          const href = projectHref(p);
          const ext = href.startsWith("http");
          return (
            <a key={p.slug} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-3 px-3.5 py-[11px]">
              <span className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-xl text-[9px] text-muted" style={{ background: TONES[PROJECTS.indexOf(p)] }}>
                [Capture]
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <strong className="text-[15px] leading-tight" style={{ color: DARK }}>{p.title}</strong>
                <span className="text-[13px] font-semibold text-prune">{p.context.split(" · ").slice(0, 2).join(" · ")}</span>
                <span className="text-xs text-[#8C7C85]">{p.stack.slice(0, 2).join(" · ")}</span>
              </span>
              <Chev />
            </a>
          );
        })}
      </Group>
    </Page>
  );
}

const VID_TABS: Record<string, string | null> = { Toutes: null, Pubs: "Publicité produit", Démos: "Démo d'app", Tutos: "Tutoriel" };
function VideosScreen({ back }: { back: () => void }) {
  const [tab, setTab] = useState("Toutes");
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const list = VIDEOS.filter((v) => !VID_TABS[tab] || v.category === VID_TABS[tab]);
  async function share(slug: string) {
    const url = `${location.origin}/videos#${slug}`;
    try {
      if (navigator.share) await navigator.share({ url });
      else await navigator.clipboard.writeText(url);
    } catch {}
  }
  return (
    <div className="relative h-full bg-[#3E1A39] text-white">
      <div className="h-full snap-y snap-mandatory overflow-y-auto">
        {list.map((v) => (
          <section key={v.slug} className="relative h-full snap-start" aria-label={v.title}>
            <div className="absolute inset-0 bg-[linear-gradient(170deg,#C07AB3_0%,#8A3F7D_45%,#3E1A39_100%)]" />
            <span className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 text-[13px] text-white/70">[Vidéo 9:16 à venir]</span>
            <div className="absolute bottom-[150px] right-3.5 flex flex-col items-center gap-5 text-xs font-semibold">
              {[
                { icon: <Heart size={22} fill={liked.has(v.slug) ? "currentColor" : "none"} />, label: "J'aime", on: () => setLiked((s) => new Set(s.has(v.slug) ? [...s].filter((x) => x !== v.slug) : [...s, v.slug])) },
                { icon: <Share size={22} />, label: "Partager", on: () => share(v.slug) },
                { icon: muted ? <VolumeX size={22} /> : <Volume2 size={22} />, label: "Son", on: () => setMuted((m) => !m) },
              ].map((a) => (
                <button key={a.label} type="button" onClick={a.on} className="flex flex-col items-center gap-1">
                  <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-black/25">{a.icon}</span>
                  {a.label}
                </button>
              ))}
            </div>
            <div className="absolute bottom-[54px] left-[18px] right-20 flex flex-col gap-2">
              <span className="self-start rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold">
                {v.category} · {v.duration}
              </span>
              <strong className="text-xl leading-tight">{v.title}</strong>
              <span className="text-sm leading-[1.45] opacity-90">{v.format}</span>
            </div>
            <div className="absolute bottom-[34px] left-[18px] right-[18px] h-[3px] rounded bg-white/30" />
          </section>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-[18px] pb-4 pt-[max(16px,env(safe-area-inset-top))]">
        <button type="button" onClick={back} aria-label="Fermer" className="pointer-events-auto flex h-[34px] w-[34px] items-center justify-center rounded-full bg-black/25">
          <X size={18} strokeWidth={2.4} />
        </button>
        <div className="pointer-events-auto flex gap-[18px] text-[15px] font-semibold">
          {Object.keys(VID_TABS).map((t) => (
            <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={tab === t ? "border-b-2 border-white pb-[3px]" : "opacity-70"}>
              {t}
            </button>
          ))}
        </div>
        <span className="w-[34px]" />
      </div>
    </div>
  );
}

function BlogScreen({ back }: { back: () => void }) {
  const [first, ...rest] = POSTS;
  return (
    <Page>
      <Nav onBack={back} />
      <Title>Blog</Title>
      <Link href={`/blog/${first.slug}`} className="flex shrink-0 flex-col overflow-hidden rounded-[20px] bg-white">
        <div className="relative flex h-[150px] items-center justify-center text-xs text-muted" style={{ background: first.tone }}>
          [Illustration]
          <span className="absolute left-3 top-3 rounded-full bg-prune px-[9px] py-1 text-[11px] font-bold text-white">À la une</span>
        </div>
        <div className="flex flex-col gap-1 px-4 py-3.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.04em] text-prune">{first.category}</span>
          <strong className="text-lg leading-tight" style={{ color: DARK }}>{first.title}</strong>
          <span className="text-xs text-[#8C7C85]">{first.minutes} min de lecture</span>
        </div>
      </Link>
      <Group>
        {rest.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="flex items-center gap-3 px-3.5 py-[11px]">
            <span className="flex min-w-0 flex-col gap-[3px]">
              <span className="text-[11px] font-bold uppercase tracking-[0.04em] text-prune">{p.category}</span>
              <strong className="text-[15px] leading-tight" style={{ color: DARK }}>{p.title}</strong>
              <span className="text-xs text-[#8C7C85]">{p.minutes} min de lecture</span>
            </span>
            <span className="ml-auto h-[58px] w-[58px] shrink-0 rounded-xl" style={{ background: p.tone }} />
          </Link>
        ))}
      </Group>
    </Page>
  );
}

function AProposScreen({ back, open }: { back: () => void; open: (s: Screen) => void }) {
  const steps = TIMELINE.filter((s) => s.kind !== "Objectif").slice(0, 4);
  const action = "flex flex-1 flex-col items-center gap-1 rounded-[14px] bg-white py-2.5 text-[11px] font-semibold text-prune";
  return (
    <Page>
      <Nav onBack={back} />
      <div className="-mt-2.5 flex flex-col items-center gap-1.5 text-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-line text-[11px] text-muted">[Photo]</span>
        <Name className="mt-1 text-[28px]" />
        <span className="text-sm text-[#5A4752]">
          {PROFILE.role} · {PROFILE.city}
        </span>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => open("assistante")} className={action}>
          <MessageCircle size={20} /> Question
        </button>
        <a href={PROFILE.phoneHref} className={action}>
          <PhoneIcon size={20} /> Appeler
        </a>
        <a href={`mailto:${PROFILE.email}`} className={action}>
          <Mail size={20} /> E-mail
        </a>
        <button type="button" onClick={() => open("cv")} className={action}>
          <FileText size={20} /> CV
        </button>
      </div>
      <span className="-mb-1.5 px-1 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#8C7C85]">Parcours</span>
      <Group>
        {steps.map((s, i) => (
          <div key={s.title} className="flex items-center gap-3 px-3.5 py-[11px]">
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${i === 0 ? "bg-prune" : "bg-rose"}`} />
            <span className="flex flex-col gap-px">
              <span className="text-xs text-[#8C7C85]">{s.period.replace(" · En cours", "")}</span>
              <strong className="text-sm" style={{ color: DARK }}>{s.short ?? s.title}</strong>
              <span className="text-[13px] font-semibold text-prune">{s.place.split(" · ")[0]}</span>
            </span>
          </div>
        ))}
      </Group>
      <Group>
        <button type="button" onClick={() => open("objectif")} className="flex w-full items-center gap-3 px-3.5 py-[11px] text-sm">
          <span className="font-semibold" style={{ color: DARK }}>Objectif</span>
          <span className="ml-auto font-semibold text-prune">Sécurité de l&apos;IA</span>
          <ChevronRight size={16} className="text-[#C4B5BF]" />
        </button>
        <div className="flex items-center gap-3 px-3.5 py-[11px] text-sm">
          <span className="font-semibold" style={{ color: DARK }}>Langues</span>
          <span className="ml-auto text-[#5A4752]">{LANGUAGES.map((l) => l.name).join(", ")}</span>
        </div>
      </Group>
      <Link href="/a-propos" className="text-center text-sm font-semibold text-prune">
        Voir la page À propos complète →
      </Link>
    </Page>
  );
}

function ContactScreen({ back }: { back: () => void }) {
  const f = useMailForm();
  const row = "flex items-center gap-3 px-3.5 py-[11px] text-[15px]";
  const lab = "w-[72px] shrink-0";
  if (f.state === "sent") {
    return (
      <Page>
        <Nav onBack={back} />
        <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center" role="status">
          <strong className="text-2xl" style={{ color: DARK }}>Message envoyé !</strong>
          <span className="text-[#5A4752]">Hermine te répond sous {PROFILE.responseTime}.</span>
        </div>
      </Page>
    );
  }
  return (
    <Page>
      <Nav onBack={back} />
      <Title>Contact</Title>
      <p className="-mt-1.5 text-[15px] leading-normal text-[#5A4752]">Application, automatisation, vidéo, ou offre de stage ou d&apos;emploi : je réponds sous {PROFILE.responseTime}.</p>
      <div className="flex gap-2.5">
        <a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#25B455] p-3 text-[15px] font-bold text-white">
          <WhatsAppGlyph size={18} /> WhatsApp
        </a>
        <a href={PROFILE.phoneHref} className="flex flex-1 items-center justify-center gap-2 rounded-[14px] bg-white p-3 text-[15px] font-bold text-prune">
          <PhoneIcon size={18} /> Appeler
        </a>
      </div>
      <form
        className="flex flex-col gap-3.5"
        onSubmit={(e) => {
          e.preventDefault();
          f.submit();
        }}
      >
        <Group>
          <label className={row}>
            <span className={lab} style={{ color: DARK }}>Sujet</span>
            <select value={f.reason} onChange={(e) => f.setReason(e.target.value)} className="min-w-0 flex-1 appearance-none bg-transparent font-semibold text-prune outline-none">
              {CONTACT_REASONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <Chev />
          </label>
          <label className={row}>
            <span className={lab} style={{ color: DARK }}>Nom</span>
            <input value={f.name} onChange={(e) => f.setName(e.target.value)} placeholder="Prénom Nom" autoComplete="name" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#B5A6AF]" />
          </label>
          <label className={row}>
            <span className={lab} style={{ color: DARK }}>E-mail</span>
            <input type="email" value={f.email} onChange={(e) => f.setEmail(e.target.value)} placeholder="nom@exemple.com" autoComplete="email" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#B5A6AF]" />
          </label>
          <label className={`${row} items-start`}>
            <span className={lab} style={{ color: DARK }}>Message</span>
            <textarea value={f.message} onChange={(e) => f.setMessage(e.target.value)} rows={5} placeholder="Décris ton besoin ou colle le lien d'une offre…" className="min-w-0 flex-1 resize-none bg-transparent outline-none placeholder:text-[#B5A6AF]" />
          </label>
        </Group>
        {f.state === "error" && (
          <p className="text-sm font-semibold text-[#B3261E]" role="alert">
            {f.error}
          </p>
        )}
        <button type="submit" disabled={f.state === "sending"} className="flex items-center justify-center gap-2 rounded-[14px] bg-prune p-[15px] text-base font-bold text-white disabled:opacity-60">
          <Send size={17} /> {f.state === "sending" ? "Envoi…" : "Envoyer"}
        </button>
      </form>
      <span className="text-center text-xs text-[#8C7C85]">{PROFILE.email}</span>
    </Page>
  );
}

function CvScreen({ back }: { back: () => void }) {
  return (
    <div className="relative flex h-full flex-col bg-[#E3DAE0]">
      <div className="flex shrink-0 items-center justify-between border-b border-[#DCCCD7] bg-[#FAF6F9]/95 px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))]">
        <button type="button" onClick={back} className="text-base font-semibold text-prune">
          OK
        </button>
        <strong className="text-sm" style={{ color: DARK }}>CV_Hermine_AMOUZOUN.pdf</strong>
        <a href={PROFILE.cvFile} download aria-label="Télécharger" className="text-prune">
          <Share size={20} />
        </a>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="shadow-[0_6px_24px_rgba(42,27,36,0.18)]">
          <CvSheet scale={0.82} />
        </div>
        <p className="mt-3 text-center text-xs text-[#6B5560]">Page 1 sur 1</p>
      </div>
      <div className="px-4 pb-[max(34px,env(safe-area-inset-bottom))] pt-2">
        <a href={PROFILE.cvFile} download className="flex items-center justify-center gap-2 rounded-[14px] bg-prune p-[15px] text-base font-bold text-white">
          <Download size={18} /> Télécharger le PDF
        </a>
      </div>
    </div>
  );
}

function ObjectifScreen({ back, open }: { back: () => void; open: (s: Screen) => void }) {
  return (
    <Page bg="#FFF8D6">
      <Nav onBack={back} />
      <pre className="whitespace-pre-wrap font-mono text-[13px] leading-[1.75] text-[#3A3020]">{OBJECTIF}</pre>
      <button type="button" onClick={() => open("blog")} className="self-start font-mono text-[13px] font-semibold text-prune-dark underline underline-offset-2">
        Mes notes sont sur le blog →
      </button>
    </Page>
  );
}

function AssistanteScreen({ back, open }: { back: () => void; open: (s: Screen) => void }) {
  const { messages, loading, send } = useChat();
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);
  const chips: { label: string; on: () => void }[] =
    messages.length === 1
      ? SUGGESTIONS.map((s) => ({ label: s, on: () => send(s) }))
      : [
          { label: "Contacter Hermine", on: () => open("contact") },
          { label: "Voir ses projets", on: () => open("projets") },
          { label: "Son CV", on: () => open("cv") },
        ];
  return (
    <div className="flex h-full flex-col bg-[#F4F0F3]">
      <div className="relative flex shrink-0 flex-col items-center gap-1 border-b border-[#DCCCD7] bg-[#FAF6F9]/95 px-4 pb-3 pt-[max(10px,env(safe-area-inset-top))]">
        <button type="button" onClick={back} aria-label="Retour" className="absolute left-3 top-[max(22px,calc(env(safe-area-inset-top)+12px))] text-prune">
          <ChevronLeft size={24} strokeWidth={2.4} />
        </button>
        <AppTile id="assistante" size={44} shadow={false} />
        <strong className="text-[13px]" style={{ color: DARK }}>Assistante d&apos;Hermine</strong>
        <span className="-mt-[3px] text-[11px] text-[#8C7C85]">répond en quelques secondes</span>
      </div>
      <div ref={listRef} className="flex flex-1 flex-col gap-2 overflow-y-auto px-3.5 py-4" aria-live="polite">
        {messages.map((m, i) => (
          <p
            key={i}
            className={`max-w-[78%] px-[13px] py-[9px] text-[15px] leading-[1.4] ${m.role === "user" ? "self-end rounded-[18px_18px_4px_18px] bg-prune text-white" : "self-start rounded-[18px_18px_18px_4px] bg-white"}`}
            style={m.role === "user" ? undefined : { color: DARK }}
          >
            {m.content}
          </p>
        ))}
        {loading && <p className="self-start rounded-[18px_18px_18px_4px] bg-white px-[13px] py-[9px] text-[#8C7C85]">…</p>}
      </div>
      <div className="flex shrink-0 gap-2 overflow-x-auto px-3.5 pb-2.5">
        {chips.map((c) => (
          <button key={c.label} type="button" onClick={c.on} className="shrink-0 rounded-full border border-[#E2D3DE] bg-white px-3 py-[7px] text-[13px] font-semibold text-prune">
            {c.label}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
          setInput("");
        }}
        className="flex shrink-0 items-center gap-2.5 border-t border-[#DCCCD7] bg-[#FAF6F9]/95 px-3.5 pb-[max(14px,env(safe-area-inset-bottom))] pt-2.5"
      >
        <label className="flex-1">
          <span className="sr-only">Ta question</span>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Pose ta question…" maxLength={500} className="w-full rounded-full border border-[#E2D3DE] bg-white px-3.5 py-[9px] text-base outline-none placeholder:text-[#B5A6AF]" />
        </label>
        <button type="submit" aria-label="Envoyer" disabled={loading} className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-prune text-white disabled:opacity-50">
          <ArrowUp size={17} strokeWidth={2.5} />
        </button>
      </form>
    </div>
  );
}

function RechercheScreen({ back }: { back: () => void }) {
  const [q, setQ] = useState("");
  const n = q.trim().toLowerCase();
  const results = n
    ? [
        ...PROJECTS.filter((p) => `${p.title} ${p.summary} ${p.stack.join(" ")}`.toLowerCase().includes(n)).map((p) => ({ kind: "Projet", title: p.title, href: projectHref(p) })),
        ...POSTS.filter((p) => `${p.title} ${p.excerpt}`.toLowerCase().includes(n)).map((p) => ({ kind: "Article", title: p.title, href: `/blog/${p.slug}` })),
        ...VIDEOS.filter((v) => `${v.title} ${v.category}`.toLowerCase().includes(n)).map((v) => ({ kind: "Vidéo", title: v.title, href: `/videos#${v.slug}` })),
      ]
    : [];
  return (
    <Page>
      <div className="mt-2 flex items-center gap-3">
        <label className="flex flex-1 items-center gap-2 rounded-xl bg-[#E9E1E7] px-3 py-2">
          <Search size={16} className="text-[#8C7C85]" aria-hidden="true" />
          <span className="sr-only">Rechercher</span>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Projets, articles, vidéos…" className="w-full bg-transparent text-base outline-none placeholder:text-[#8C7C85]" />
        </label>
        <button type="button" onClick={back} className="text-base text-prune">
          Annuler
        </button>
      </div>
      {n && !results.length && <p className="py-10 text-center text-sm text-[#8C7C85]">Aucun résultat pour « {q} ».</p>}
      {results.length > 0 && (
        <Group>
          {results.map((r) => (
            <a key={r.kind + r.title} href={r.href} className="flex items-center gap-3 px-3.5 py-[11px]">
              <span className="flex min-w-0 flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.04em] text-prune">{r.kind}</span>
                <span className="text-[15px] font-semibold leading-tight" style={{ color: DARK }}>{r.title}</span>
              </span>
              <Chev />
            </a>
          ))}
        </Group>
      )}
    </Page>
  );
}

/* =================== Écran d'accueil =================== */
const GRID: AppId[] = ["projets", "videos", "blog", "apropos", "cv", "objectif", "github", "linkedin"];
const DOCK: AppId[] = ["whatsapp", "contact", "assistante", "quitter"];

function Icon({ id, onOpen, label }: { id: AppId; onOpen: (s: Screen) => void; label?: string }) {
  const tile = <AppTile id={id} size={62} shadow={!!label} />;
  const text = label ? <span className="whitespace-nowrap text-xs font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.35)]">{label}</span> : null;
  const cls = "flex w-20 flex-col items-center gap-1.5 active:scale-95 transition-transform";
  const name = id === "quitter" ? "Quitter le mode iPhone" : APPS[id].label;
  if (id === "quitter")
    return (
      <Link href="/" aria-label={name} className={cls}>
        {tile}
      </Link>
    );
  if (EXTERNAL[id])
    return (
      <a href={EXTERNAL[id]} target="_blank" rel="noopener noreferrer" aria-label={label ? undefined : name} className={cls}>
        {tile}
        {text}
      </a>
    );
  return (
    <button type="button" onClick={() => onOpen(id as Screen)} aria-label={label ? undefined : name} className={cls}>
      {tile}
      {text}
    </button>
  );
}

export default function Phone() {
  const [screen, setScreen] = useState<Screen | null>(null);
  const time = useSyncExternalStore(subscribe, () => fTime.format(new Date()), () => "--:--");
  const day = useSyncExternalStore(subscribe, () => fDay.format(new Date()), () => "");
  const back = () => setScreen(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setScreen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const screens: Record<Screen, ReactNode> = {
    projets: <ProjetsScreen back={back} />,
    videos: <VideosScreen back={back} />,
    blog: <BlogScreen back={back} />,
    apropos: <AProposScreen back={back} open={setScreen} />,
    cv: <CvScreen back={back} />,
    objectif: <ObjectifScreen back={back} open={setScreen} />,
    contact: <ContactScreen back={back} />,
    assistante: <AssistanteScreen back={back} open={setScreen} />,
    recherche: <RechercheScreen back={back} />,
  };

  return (
    <div className="fixed inset-0 overflow-hidden font-sans" style={{ color: DARK }}>
      <Wallpaper vertical />

      <div className="absolute inset-x-5 top-[max(28px,env(safe-area-inset-top))] mx-auto grid max-w-[420px] grid-cols-4 justify-items-center gap-y-5">
        <button type="button" onClick={() => setScreen("apropos")} className={`col-span-4 flex h-[154px] flex-col justify-between justify-self-stretch rounded-3xl p-4 text-left shadow-[0_8px_24px_rgba(42,27,36,0.12)] ${GLASS}`}>
          <span className="flex items-center gap-3">
            <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-line text-[10px] text-muted ring-2 ring-white">[Photo]</span>
            <span className="flex min-w-0 flex-col gap-0.5">
              <Name className="text-[21px]" />
              <span className="text-[13px] font-semibold text-[#3D2C36]">{PROFILE.role}</span>
            </span>
          </span>
          <span className="flex items-center justify-between border-t border-ink/15 pt-2.5">
            <span className="text-[13px] font-bold text-prune">Ouverte aux opportunités</span>
            <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-prune text-white">
              <ArrowRight size={14} strokeWidth={2.5} />
            </span>
          </span>
        </button>
        <div className={`col-span-2 flex h-[158px] flex-col justify-between justify-self-stretch rounded-3xl p-[15px] shadow-[0_8px_24px_rgba(42,27,36,0.12)] ${GLASS}`}>
          <span className="text-xs font-bold uppercase tracking-[0.06em] text-prune">{PROFILE.city}</span>
          <strong className="text-[42px] leading-none tracking-[-0.03em]">{time}</strong>
          <span className="text-xs capitalize text-[#4D3B45]">{day}</span>
        </div>
        <button
          type="button"
          onClick={() => setScreen("videos")}
          className="relative col-span-2 flex h-[158px] flex-col justify-between justify-self-stretch overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#B566A7,#7A3A6F)] p-[15px] text-left text-white shadow-[0_8px_24px_rgba(42,27,36,0.2)]"
        >
          <span className="text-xs font-bold uppercase tracking-[0.06em] opacity-85">Showreel</span>
          <span className="absolute right-3.5 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-prune">
            <Play size={14} fill="currentColor" strokeWidth={0} />
          </span>
          <strong className="text-base leading-tight">Mes vidéos en 45 secondes</strong>
        </button>
        {GRID.map((id) => (
          <Icon key={id} id={id} onOpen={setScreen} label={APPS[id].label} />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setScreen("recherche")}
        className={`absolute bottom-[calc(116px+env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${GLASS}`}
      >
        <Search size={12} strokeWidth={2.5} /> Rechercher
      </button>

      <nav aria-label="Dock" className={`absolute inset-x-3 bottom-[max(24px,env(safe-area-inset-bottom))] mx-auto flex max-w-[420px] justify-between rounded-[34px] px-4 py-3.5 ${GLASS}`}>
        {DOCK.map((id) => (
          <Icon key={id} id={id} onOpen={setScreen} />
        ))}
      </nav>

      <AnimatePresence>
        {screen && (
          <motion.div
            key={screen}
            role="dialog"
            aria-modal="true"
            aria-label={screen === "recherche" ? "Recherche" : APPS[screen].label}
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 30 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="absolute inset-0 z-10 overflow-hidden"
          >
            {screens[screen]}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
