"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUp, ChevronLeft, ChevronRight, Download, LayoutGrid, List, Pause, Play, Search, Send, Volume2, Maximize2 } from "lucide-react";
import { CONTACT_REASONS, POSTS, PROFILE, PROJECTS, VIDEOS, LANGUAGES, type Project } from "@/data/site";
import { SUGGESTIONS, useChat } from "@/components/useChat";
import { CvSheet, Name, OBJECTIF, sendContact } from "@/components/modes/shared";

type Open = (id: string) => void;

/* =================== Projets (Finder) =================== */
const TAGS = [
  { name: "Web", color: "#9A4F8C" },
  { name: "Mobile", color: "#2F78D0" },
  { name: "Automatisation", color: "#EE8F1F" },
];
const TONES = ["#E8DCE6", "#F4EAF3", "#EFE7EE", "#DDBFD8", "#F4EAF3", "#E8DCE6"];

function projectHref(p: Project) {
  return p.hasCaseStudy ? `/projets/${p.slug}` : (p.link ?? "/projets");
}

export function FinderApp({ open }: { open: Open }) {
  const [tag, setTag] = useState<string | null>(null);
  const [sel, setSel] = useState<string>(PROJECTS[0].slug);
  const [list, setList] = useState(false);
  const [q, setQ] = useState("");
  const items = PROJECTS.filter((p) => (!tag || p.filters.includes(tag)) && (!q || `${p.title} ${p.stack.join(" ")}`.toLowerCase().includes(q.toLowerCase())));
  const selected = PROJECTS.find((p) => p.slug === sel);

  function launch(p: Project) {
    const href = projectHref(p);
    if (href.startsWith("http")) window.open(href, "_blank", "noopener,noreferrer");
    else window.location.assign(href);
  }

  return (
    <div className="flex h-full">
      <aside className="flex w-[178px] shrink-0 flex-col gap-0.5 border-r border-[#E2D3DE] bg-[#F6EEF4]/95 px-2.5 py-3.5 text-[13px] text-[#1E1418]">
        <span className="px-2 py-1 text-[11px] font-bold text-[#8C7C85]">Favoris</span>
        {[
          ["projets", "Projets"],
          ["videos", "Vidéos"],
          ["blog", "Blog"],
          ["apropos", "À propos"],
          ["contact", "Contact"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => (id === "projets" ? setTag(null) : open(id))}
            className={`flex items-center gap-2 rounded-[7px] px-2 py-1.5 text-left ${id === "projets" && !tag ? "bg-prune/15 font-semibold" : "hover:bg-prune/10"}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-prune" aria-hidden="true" />
            {label}
          </button>
        ))}
        <span className="px-2 pb-1 pt-3.5 text-[11px] font-bold text-[#8C7C85]">Étiquettes</span>
        {TAGS.map((t) => (
          <button
            key={t.name}
            type="button"
            aria-pressed={tag === t.name}
            onClick={() => setTag(tag === t.name ? null : t.name)}
            className={`flex items-center gap-2 rounded-[7px] px-2 py-1.5 text-left ${tag === t.name ? "bg-prune/15 font-semibold" : "hover:bg-prune/10"}`}
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.color }} aria-hidden="true" />
            {t.name}
          </button>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-[46px] shrink-0 items-center gap-3 border-b border-line px-4 text-[#5A4752]">
          <strong className="text-sm text-[#1E1418]">{tag ?? "Projets"}</strong>
          <span className="ml-auto flex gap-0.5 rounded-[7px] bg-[#F4EEF2] p-[3px]" role="group" aria-label="Présentation">
            <button type="button" aria-pressed={!list} aria-label="Icônes" onClick={() => setList(false)} className={`flex rounded-[5px] px-[7px] py-[3px] ${!list ? "bg-white shadow-sm" : ""}`}>
              <LayoutGrid size={14} />
            </button>
            <button type="button" aria-pressed={list} aria-label="Liste" onClick={() => setList(true)} className={`flex rounded-[5px] px-[7px] py-[3px] ${list ? "bg-white shadow-sm" : ""}`}>
              <List size={14} />
            </button>
          </span>
          <label className="flex w-[160px] items-center gap-1.5 rounded-[7px] bg-[#F4EEF2] px-2.5 py-1.5 text-xs">
            <Search size={13} aria-hidden="true" />
            <span className="sr-only">Rechercher un projet</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher" className="w-full bg-transparent outline-none placeholder:text-[#8C7C85]" />
          </label>
        </div>

        <div className={`min-h-0 flex-1 overflow-auto p-4 ${list ? "flex flex-col gap-0.5" : "grid grid-cols-3 content-start gap-3.5"}`} role="listbox" aria-label="Projets">
          {items.map((p) => {
            const i = PROJECTS.indexOf(p);
            const active = sel === p.slug;
            return (
              <button
                key={p.slug}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => setSel(p.slug)}
                onDoubleClick={() => launch(p)}
                onKeyDown={(e) => e.key === "Enter" && launch(p)}
                className={list ? `flex items-center gap-3 rounded-lg px-2 py-1.5 text-left text-[13px] ${active ? "bg-prune text-white" : "hover:bg-prune/10"}` : `flex flex-col items-center gap-[7px] rounded-[10px] p-2 ${active ? "bg-prune/12" : "hover:bg-prune/5"}`}
              >
                {list ? (
                  <>
                    <span className="h-7 w-10 shrink-0 rounded" style={{ background: TONES[i] }} />
                    <span className="flex-1 font-medium">{p.title}</span>
                    <span className={active ? "text-white/80" : "text-[#8C7C85]"}>{p.year}</span>
                  </>
                ) : (
                  <>
                    <span className="flex aspect-[16/10] w-full items-center justify-center rounded-lg text-[11px] text-[#8C7C85] shadow-[0_1px_3px_rgba(42,27,36,0.12)]" style={{ background: TONES[i] }}>
                      [Capture]
                    </span>
                    <span className={`rounded px-1.5 text-center text-xs font-medium ${active ? "bg-prune text-white" : ""}`}>{p.title}</span>
                  </>
                )}
              </button>
            );
          })}
          {!items.length && <p className="col-span-3 py-10 text-center text-sm text-[#8C7C85]">Aucun projet.</p>}
        </div>

        <div className="flex min-h-[30px] shrink-0 items-center gap-2 border-t border-line px-4 py-1.5 text-[11px] text-[#8C7C85]">
          {selected ? (
            <>
              <strong className="shrink-0 whitespace-nowrap text-[#1E1418]">{selected.title}</strong>
              <span className="truncate">{selected.summary}</span>
              <button type="button" onClick={() => launch(selected)} className="ml-auto shrink-0 font-semibold text-prune">
                Ouvrir →
              </button>
            </>
          ) : (
            <span className="mx-auto">{items.length} éléments</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* =================== Vidéos (lecteur) =================== */
export function VideosApp() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const v = VIDEOS[i];
  return (
    <div className="flex h-full">
      <div className="relative flex flex-1 items-center justify-center bg-[linear-gradient(150deg,#C07AB3,#7A3A6F_60%,#4E2047)]">
        <span className="absolute left-[18px] top-4 text-[13px] text-white/75">[{v.title} · vidéo à venir]</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Lecture"}
          className="flex h-[74px] w-[74px] items-center justify-center rounded-full bg-white/20 text-white backdrop-blur"
        >
          {playing ? <Pause size={30} fill="currentColor" strokeWidth={0} /> : <Play size={30} fill="currentColor" strokeWidth={0} className="ml-1" />}
        </button>
        <div className="absolute bottom-[18px] left-1/2 flex w-[min(440px,90%)] -translate-x-1/2 flex-col gap-2 rounded-[14px] bg-ink/55 px-3.5 py-2.5 text-white backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <Volume2 size={16} aria-hidden="true" />
            <span className="flex items-center gap-[18px]">
              <button type="button" aria-label="Vidéo précédente" onClick={() => setI((i - 1 + VIDEOS.length) % VIDEOS.length)}>
                <ChevronLeft size={16} />
              </button>
              <button type="button" aria-label={playing ? "Pause" : "Lecture"} onClick={() => setPlaying((p) => !p)}>
                {playing ? <Pause size={20} fill="currentColor" strokeWidth={0} /> : <Play size={20} fill="currentColor" strokeWidth={0} />}
              </button>
              <button type="button" aria-label="Vidéo suivante" onClick={() => setI((i + 1) % VIDEOS.length)}>
                <ChevronRight size={16} />
              </button>
            </span>
            <Maximize2 size={15} aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2.5 text-[11px]">
            <span>0:00</span>
            <div className="h-1 flex-1 rounded bg-white/30" />
            <span>{v.duration}</span>
          </div>
        </div>
      </div>
      <div className="flex w-[230px] shrink-0 flex-col gap-1.5 overflow-y-auto border-l border-[#E6D9E2] bg-[#FBF8FB] p-3">
        <span className="px-1.5 pb-1.5 pt-0.5 text-[11px] font-bold text-[#8C7C85]">À suivre</span>
        {VIDEOS.map((x, j) => (
          <button
            key={x.slug}
            type="button"
            onClick={() => {
              setI(j);
              setPlaying(false);
            }}
            aria-current={i === j}
            className={`flex items-center gap-2.5 rounded-lg p-1.5 text-left ${i === j ? "bg-prune/12" : "hover:bg-prune/5"}`}
          >
            <span className="flex h-[54px] w-[34px] shrink-0 items-center justify-center rounded-md text-prune" style={{ background: x.tone }}>
              <Play size={12} fill="currentColor" strokeWidth={0} />
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-xs font-semibold leading-tight text-[#1E1418]">{x.title}</span>
              <span className="text-[11px] text-[#8C7C85]">
                {x.category} · {x.duration}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* =================== Contact (Mail) =================== */
export function useMailForm() {
  const [reason, setReason] = useState("Stage ou emploi");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  async function submit() {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Indique ton nom, ton e-mail et ton message.");
      setState("error");
      return;
    }
    setState("sending");
    try {
      await sendContact({ name, email, reason, message: subject ? `Objet : ${subject}\n\n${message}` : message });
      setState("sent");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Envoi impossible.");
      setState("error");
    }
  }
  return { reason, setReason, name, setName, email, setEmail, subject, setSubject, message, setMessage, state, error, submit };
}
export type MailForm = ReturnType<typeof useMailForm>;

export function MailSendButton({ f }: { f: MailForm }) {
  return (
    <button
      type="button"
      onClick={f.submit}
      disabled={f.state === "sending" || f.state === "sent"}
      className="inline-flex items-center gap-1.5 rounded-[7px] bg-prune px-3 py-[5px] text-xs font-bold text-white disabled:opacity-60"
    >
      <Send size={13} /> {f.state === "sending" ? "Envoi…" : "Envoyer"}
    </button>
  );
}

export function MailApp({ f }: { f: MailForm }) {
  if (f.state === "sent") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-8 text-center" role="status">
        <strong className="text-xl text-[#1E1418]">Message envoyé, merci !</strong>
        <span className="text-sm text-[#8C7C85]">Hermine te répond sous {PROFILE.responseTime}.</span>
      </div>
    );
  }
  const row = "flex items-center gap-2 border-b border-[#EEE3EB] px-4 py-2 text-[13px]";
  const lab = "w-[52px] shrink-0 text-[#8C7C85]";
  const inp = "min-w-0 flex-1 bg-transparent text-[#1E1418] outline-none placeholder:text-[#B5A6AF]";
  return (
    <form
      className="flex h-full flex-col"
      onSubmit={(e) => {
        e.preventDefault();
        f.submit();
      }}
    >
      <div className={row}>
        <span className={lab}>À :</span>
        <span className="rounded-md bg-prune/15 px-2 py-0.5 font-semibold text-prune-dark">{PROFILE.fullName}</span>
        <span className="text-[#8C7C85]">&lt;{PROFILE.email}&gt;</span>
      </div>
      <div className={row}>
        <label htmlFor="mail-name" className={lab}>De :</label>
        <input id="mail-name" value={f.name} onChange={(e) => f.setName(e.target.value)} placeholder="Ton nom" autoComplete="name" className={inp} />
        <label htmlFor="mail-email" className="sr-only">Ton e-mail</label>
        <input id="mail-email" type="email" value={f.email} onChange={(e) => f.setEmail(e.target.value)} placeholder="ton@email.com" autoComplete="email" className={inp} />
      </div>
      <div className={row}>
        <label htmlFor="mail-subject" className={lab}>Objet :</label>
        <input id="mail-subject" value={f.subject} onChange={(e) => f.setSubject(e.target.value)} placeholder="Proposition de stage · développement mobile" className={`${inp} font-semibold`} />
      </div>
      <div className="flex flex-wrap gap-1.5 border-b border-[#EEE3EB] px-4 py-3" role="group" aria-label="C'est pour…">
        {CONTACT_REASONS.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={f.reason === r}
            onClick={() => f.setReason(r)}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${f.reason === r ? "bg-prune text-white" : "bg-[#F4EEF2] text-[#5A4752]"}`}
          >
            {r}
          </button>
        ))}
      </div>
      <label htmlFor="mail-body" className="sr-only">Message</label>
      <textarea
        id="mail-body"
        value={f.message}
        onChange={(e) => f.setMessage(e.target.value)}
        placeholder={"Bonjour Hermine,\n\nDécris ton projet ou colle le lien d'une offre…"}
        className="min-h-0 flex-1 resize-none p-4 text-sm leading-[1.7] text-[#1E1418] outline-none placeholder:text-[#B5A6AF]"
      />
      <div className="flex items-center justify-between border-t border-[#EEE3EB] px-4 py-2.5 text-xs text-[#8C7C85]">
        <span className={f.state === "error" ? "font-semibold text-[#B3261E]" : ""} role={f.state === "error" ? "alert" : undefined}>
          {f.state === "error" ? f.error : `Réponse sous ${PROFILE.responseTime} · envoyé depuis le portfolio`}
        </span>
      </div>
    </form>
  );
}

/* =================== À propos de cette développeuse =================== */
export function AboutApp({ open }: { open: Open }) {
  const specs = [
    ["Formation", "Licence AIP · ENEAM, 2026"],
    ["Expérience", "Stagiaire pro · Cashless Africa"],
    ["Spécialités", "Web, mobile, vidéo"],
    ["Langues", LANGUAGES.map((l) => l.name).join(", ")],
    ["Objectif", "Sécurité de l'IA"],
    ["Localisation", `${PROFILE.city}, ${PROFILE.country}`],
  ];
  return (
    <div className="flex h-full flex-col items-center gap-2.5 overflow-y-auto px-[30px] py-[26px] text-center">
      <span className="flex h-[118px] w-[118px] shrink-0 items-center justify-center rounded-full bg-line text-xs text-muted shadow-[0_6px_18px_rgba(42,27,36,0.15)]">[Photo]</span>
      <Name className="mt-1.5 text-[30px]" />
      <span className="text-[13px] text-[#8C7C85]">{PROFILE.role} · version 2026</span>
      <dl className="my-2.5 flex flex-col gap-[7px] self-stretch text-[13px]">
        {specs.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[1fr_1.4fr] gap-3 text-left">
            <dt className="text-right font-semibold text-[#1E1418]">{k}</dt>
            <dd className="text-[#5A4752]">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex gap-2.5">
        <Link href="/a-propos#parcours" className="rounded-[7px] border border-[#DCCCD7] bg-[#F4EEF2] px-3.5 py-1.5 text-[13px] font-medium">
          Voir mon parcours…
        </Link>
        <button type="button" onClick={() => open("cv")} className="rounded-[7px] bg-prune px-3.5 py-1.5 text-[13px] font-semibold text-white">
          Ouvrir le CV
        </button>
      </div>
      <span className="mt-auto pt-3 text-[11px] text-[#A8989F]">™ et © 2023–2026 {PROFILE.fullName}. Tous droits réservés.</span>
    </div>
  );
}

/* =================== CV (Aperçu) =================== */
export function CvToolbar() {
  return (
    <a href={PROFILE.cvFile} download className="inline-flex items-center gap-1.5 rounded-[7px] bg-prune px-3 py-[5px] text-xs font-bold text-white">
      <Download size={13} /> Télécharger
    </a>
  );
}
export function CvApp() {
  return (
    <div className="flex h-full">
      <div className="flex w-[120px] shrink-0 flex-col items-center gap-1.5 border-r border-[#E6D9E2] bg-[#FBF8FB] p-3.5">
        <div className="w-[84px] overflow-hidden rounded-sm shadow-[0_2px_6px_rgba(42,27,36,0.15)] outline outline-[3px] outline-offset-2 outline-prune">
          <CvSheet scale={0.24} />
        </div>
        <span className="text-[11px] text-[#8C7C85]">1</span>
      </div>
      <div className="flex-1 overflow-y-auto bg-[#E9E1E7] px-[46px] py-[22px]">
        <div className="mx-auto max-w-[560px] shadow-[0_6px_24px_rgba(42,27,36,0.18)]">
          <CvSheet scale={1.15} />
        </div>
      </div>
    </div>
  );
}

/* =================== Blog (navigateur) =================== */
export function BrowserApp() {
  const [history, setHistory] = useState<(string | null)[]>([null]);
  const [pos, setPos] = useState(0);
  const slug = history[pos];
  const post = POSTS.find((p) => p.slug === slug);
  function go(s: string | null) {
    const h = [...history.slice(0, pos + 1), s];
    setHistory(h);
    setPos(h.length - 1);
  }
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-10 shrink-0 items-center gap-2.5 border-b border-[#E6D9E2] px-3.5 text-[#5A4752]">
        <button type="button" aria-label="Page précédente" disabled={pos === 0} onClick={() => setPos(pos - 1)} className="disabled:opacity-35">
          <ChevronLeft size={16} />
        </button>
        <button type="button" aria-label="Page suivante" disabled={pos === history.length - 1} onClick={() => setPos(pos + 1)} className="disabled:opacity-35">
          <ChevronRight size={16} />
        </button>
        <div className="mx-auto w-full max-w-[460px] rounded-lg bg-[#F4EEF2] px-3 py-1.5 text-center text-xs">hermine./blog{slug ? `/${slug}` : ""}</div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto bg-cloud px-[70px] py-[30px]">
        {post ? (
          <>
            <span className="self-start rounded-full bg-lilac px-2.5 py-1 text-[11px] font-bold text-prune-dark">{post.category}</span>
            <strong className="text-[30px] leading-[1.15] tracking-[-0.02em] text-[#1E1418]">{post.title}</strong>
            <span className="text-xs text-muted">
              {PROFILE.fullName} · {post.date} · {post.minutes} min de lecture
            </span>
            <div className="flex h-[170px] shrink-0 items-center justify-center rounded-[18px] text-[13px] text-muted" style={{ background: post.tone }}>
              [Illustration de l&apos;article]
            </div>
            <p className="text-[15px] leading-[1.75] text-[#3D2C36]">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1.5 self-start font-bold text-prune">
              Lire l&apos;article complet <ArrowRight size={16} />
            </Link>
          </>
        ) : (
          <>
            <strong className="text-[30px] leading-tight tracking-[-0.02em] text-[#1E1418]">Ce que j&apos;apprends, je le partage.</strong>
            <div className="flex flex-col gap-2">
              {POSTS.map((p) => (
                <button key={p.slug} type="button" onClick={() => go(p.slug)} className="flex items-center gap-3.5 rounded-2xl bg-white p-3 text-left hover:shadow-[0_8px_24px_rgba(42,27,36,0.08)]">
                  <span className="h-14 w-14 shrink-0 rounded-xl" style={{ background: p.tone }} />
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.04em] text-prune">{p.category}</span>
                    <strong className="text-[15px] leading-snug text-[#1E1418]">{p.title}</strong>
                    <span className="text-xs text-[#8C7C85]">{p.minutes} min de lecture</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* =================== Objectif.txt =================== */
export function NoteApp({ open }: { open: Open }) {
  return (
    <div className="h-full overflow-y-auto bg-[#FFF8D6] px-5 py-[18px] font-mono text-[13px] leading-[1.75] text-[#3A3020]">
      <pre className="whitespace-pre-wrap font-mono">{OBJECTIF}</pre>
      <button type="button" onClick={() => open("blog")} className="mt-3 font-semibold text-prune-dark underline underline-offset-2">
        Mes notes sont sur le blog →
      </button>
    </div>
  );
}

/* =================== Assistante =================== */
export function ChatApp({ compact = false }: { compact?: boolean }) {
  const { messages, loading, send } = useChat();
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);
  return (
    <div className="flex h-full flex-col text-[13px] leading-[1.45]">
      <div ref={listRef} className="flex flex-1 flex-col gap-2 overflow-y-auto p-3.5" aria-live="polite">
        {messages.map((m, i) => (
          <p
            key={i}
            className={`max-w-[85%] px-3 py-2 ${m.role === "user" ? "self-end rounded-[16px_16px_4px_16px] bg-prune text-white" : "self-start rounded-[16px_16px_16px_4px] bg-[#F1E8EF] text-[#1E1418]"}`}
          >
            {m.content}
          </p>
        ))}
        {loading && <p className="self-start rounded-[16px_16px_16px_4px] bg-[#F1E8EF] px-3 py-2 text-[#8C7C85]">…</p>}
        {messages.length === 1 && !compact && (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-[#E2D3DE] px-2.5 py-1 text-xs font-semibold text-prune">
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
          setInput("");
        }}
        className="p-3 pt-0"
      >
        <label className="flex items-center gap-2 rounded-full border border-[#DCCCD7] py-[5px] pl-3 pr-[5px]">
          <span className="sr-only">Ta question</span>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Pose ta question…" maxLength={500} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#8C7C85]" />
          <button type="submit" aria-label="Envoyer" disabled={loading} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-prune text-white disabled:opacity-50">
            <ArrowUp size={13} strokeWidth={2.5} />
          </button>
        </label>
      </form>
    </div>
  );
}

