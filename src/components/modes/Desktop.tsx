"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { BatteryMedium, LogOut, Search, SlidersHorizontal, User, Wifi, X } from "lucide-react";
import { PROFILE } from "@/data/site";
import { APPS, AppTile, EXTERNAL, GLASS, Wallpaper, type AppId } from "@/components/modes/shared";
import { AboutApp, BrowserApp, ChatApp, CvApp, CvToolbar, FinderApp, MailApp, MailSendButton, NoteApp, VideosApp, useMailForm } from "@/components/modes/DesktopApps";

/* ---------- Horloge de Cotonou ---------- */
function subscribe(cb: () => void) {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
}
const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("fr-FR", { timeZone: PROFILE.timezone, ...o });
const fTime = fmt({ hour: "2-digit", minute: "2-digit" });
const fDay = fmt({ weekday: "long", day: "numeric", month: "long" });
const fBar = fmt({ weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
function useNow(f: Intl.DateTimeFormat, fallback: string) {
  return useSyncExternalStore(subscribe, () => f.format(new Date()), () => fallback);
}

/* ---------- Fenêtres ---------- */
type WinId = "projets" | "videos" | "contact" | "apropos" | "cv" | "blog" | "objectif" | "assistante";
type Win = { id: WinId; x: number; y: number; w: number; h: number; z: number; min: boolean; max: boolean };

const DEFAULTS: Record<WinId, { title: string; app: string; x: number; y: number; w: number; h: number; bg?: string }> = {
  projets: { title: "Projets", app: "Projets", x: 210, y: 74, w: 720, h: 470 },
  videos: { title: "Showreel 2026", app: "Vidéos", x: 50, y: 54, w: 800, h: 500 },
  contact: { title: "Nouveau message", app: "Mail", x: 720, y: 200, w: 500, h: 480 },
  apropos: { title: "À propos de cette développeuse", app: "À propos", x: 70, y: 70, w: 420, h: 560, bg: "#FBF8FB" },
  cv: { title: "CV_Hermine_AMOUZOUN.pdf", app: "Aperçu", x: 540, y: 48, w: 690, h: 650 },
  blog: { title: "Blog · hermine.", app: "Navigateur", x: 50, y: 50, w: 820, h: 600 },
  objectif: { title: "Objectif.txt", app: "Notes", x: 900, y: 90, w: 330, h: 440, bg: "#FFF8D6" },
  assistante: { title: "Assistante", app: "Assistante", x: 840, y: 360, w: 340, h: 380 },
};
const MENUBAR = 28;
const DOCK_SPACE = 96;

const DOCK: (AppId | "|")[] = ["accueil", "projets", "videos", "blog", "apropos", "contact", "cv", "|", "assistante", "github", "linkedin"];

function TrafficLights({ onClose, onMin, onMax, title }: { onClose: () => void; onMin: () => void; onMax: () => void; title: string }) {
  const dot = "group/tl h-3 w-3 rounded-full shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.15)]";
  return (
    <span className="group flex gap-2" onPointerDown={(e) => e.stopPropagation()}>
      <button type="button" onClick={onClose} aria-label={`Fermer ${title}`} className={`${dot} bg-[#FF5F57]`} />
      <button type="button" onClick={onMin} aria-label={`Réduire ${title}`} className={`${dot} bg-[#FEBC2E]`} />
      <button type="button" onClick={onMax} aria-label={`Agrandir ${title}`} className={`${dot} bg-[#28C840]`} />
    </span>
  );
}

export default function Desktop() {
  const [wins, setWins] = useState<Win[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const [notif, setNotif] = useState(true);
  const [selIcon, setSelIcon] = useState<string | null>(null);
  const zTop = useRef(10);
  const mail = useMailForm();
  const time = useNow(fTime, "--:--");
  const day = useNow(fDay, "");
  const bar = useNow(fBar, "");

  const focus = useCallback((id: WinId) => {
    zTop.current += 1;
    const z = zTop.current;
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z, min: false } : w)));
  }, []);

  const open = useCallback((raw: string) => {
    const id = raw as WinId;
    if (!(id in DEFAULTS)) return;
    zTop.current += 1;
    const z = zTop.current;
    setWins((ws) => {
      if (ws.some((w) => w.id === id)) return ws.map((w) => (w.id === id ? { ...w, z, min: false } : w));
      const d = DEFAULTS[id];
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.min(d.w, vw - 24);
      const h = Math.min(d.h, vh - MENUBAR - DOCK_SPACE);
      // Les positions sont pensées pour un écran de 1280 × 800 : on les adapte à l'écran réel.
      const x = Math.max(12, Math.min(Math.round((d.x / 1280) * vw), vw - w - 12));
      const y = Math.max(MENUBAR + 8, Math.min(Math.round((d.y / 800) * vh), vh - DOCK_SPACE - h));
      return [...ws, { id, x, y, w, h, z, min: false, max: false }];
    });
  }, []);

  const close = (id: WinId) => setWins((ws) => ws.filter((w) => w.id !== id));
  const patch = (id: WinId, p: Partial<Win>) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)));

  useEffect(() => {
    open("projets");
  }, [open]);

  const visible = wins.filter((w) => !w.min);
  const front = visible.reduce<Win | null>((a, w) => (!a || w.z > a.z ? w : a), null);
  const appName = front ? DEFAULTS[front.id].app : "Bureau";

  /* ---------- Déplacement d'une fenêtre ---------- */
  const drag = useRef<{ id: WinId; dx: number; dy: number } | null>(null);
  function startDrag(e: React.PointerEvent, w: Win) {
    if (w.max) return;
    focus(w.id);
    drag.current = { id: w.id, dx: e.clientX - w.x, dy: e.clientY - w.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
  function onDrag(e: React.PointerEvent) {
    const d = drag.current;
    if (!d) return;
    const x = Math.min(Math.max(e.clientX - d.dx, -200), window.innerWidth - 120);
    const y = Math.min(Math.max(e.clientY - d.dy, MENUBAR), window.innerHeight - 80);
    patch(d.id, { x, y });
  }

  function launchDock(id: AppId) {
    if (id === "accueil") return;
    if (EXTERNAL[id]) return;
    open(id);
  }

  const toolbar: Partial<Record<WinId, ReactNode>> = {
    contact: <MailSendButton f={mail} />,
    cv: <CvToolbar />,
  };
  function body(id: WinId) {
    switch (id) {
      case "projets":
        return <FinderApp open={open} />;
      case "videos":
        return <VideosApp />;
      case "contact":
        return <MailApp f={mail} />;
      case "apropos":
        return <AboutApp open={open} />;
      case "cv":
        return <CvApp />;
      case "blog":
        return <BrowserApp />;
      case "objectif":
        return <NoteApp open={open} />;
      case "assistante":
        return <ChatApp />;
    }
  }

  const flat = DOCK.filter((d) => d !== "|") as AppId[];
  const sizeFor = (id: AppId) => {
    if (hover === null) return 52;
    const dist = Math.abs(flat.indexOf(id) - hover);
    return dist === 0 ? 74 : dist === 1 ? 62 : 52;
  };

  return (
    <div className="fixed inset-0 select-none overflow-hidden font-sans text-[#1E1418]">
      <Wallpaper />

      {/* ---------- Barre de menus ---------- */}
      <header className={`absolute inset-x-0 top-0 z-[5000] flex h-7 items-center justify-between px-4 text-[13px] ${GLASS}`}>
        <div className="flex items-center gap-[18px]">
          <span className="text-sm font-extrabold">
            hermine<span className="text-prune">.</span>
          </span>
          <strong>{appName}</strong>
          <span className="hidden gap-[18px] lg:flex" aria-hidden="true">
            {["Fichier", "Édition", "Présentation", "Aller", "Fenêtre", "Aide"].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </span>
        </div>
        <div className="flex items-center gap-3.5">
          <Link href="/" className="inline-flex items-center gap-[5px] font-semibold text-prune">
            <LogOut size={14} /> Quitter le mode bureau
          </Link>
          <span className="hidden items-center gap-3.5 lg:flex" aria-hidden="true">
            <BatteryMedium size={18} />
            <Wifi size={15} />
            <Search size={14} />
            <SlidersHorizontal size={15} />
          </span>
          <span className="capitalize">{bar}</span>
        </div>
      </header>

      {/* ---------- Widgets ---------- */}
      <div className="absolute left-[22px] top-12 flex flex-col gap-4">
        <div className={`flex h-[164px] w-[164px] flex-col justify-between rounded-[22px] p-4 shadow-[0_8px_24px_rgba(42,27,36,0.12)] ${GLASS}`}>
          <span className="text-xs font-bold uppercase tracking-[0.06em] text-prune">{PROFILE.city}</span>
          <strong className="text-[44px] leading-none tracking-[-0.03em]">{time}</strong>
          <span className="text-xs capitalize text-[#4D3B45]">{day}</span>
        </div>
        <button
          type="button"
          onClick={() => open("contact")}
          className="flex h-[164px] w-[164px] flex-col justify-between rounded-[22px] bg-[linear-gradient(160deg,#B566A7,#9A4F8C)] p-4 text-left text-white shadow-[0_8px_24px_rgba(42,27,36,0.18)]"
        >
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-white/20">
            <User size={17} />
          </span>
          <strong className="text-base leading-tight">Ouverte aux opportunités</strong>
          <span className="text-xs opacity-85">Stage, emploi, freelance</span>
        </button>
      </div>

      {/* ---------- Icônes du bureau ---------- */}
      <div className="absolute right-[26px] top-[148px] flex flex-col items-center gap-4">
        {(
          [
            ["cv", "CV_Hermine.pdf", "cv"],
            ["videos", "Showreel.mp4", "videos"],
            ["objectif", "Objectif.txt", "objectif"],
          ] as const
        ).map(([tile, label, win]) => (
          <button
            key={label}
            type="button"
            onClick={() => setSelIcon(label)}
            onDoubleClick={() => open(win)}
            onKeyDown={(e) => e.key === "Enter" && open(win)}
            aria-label={`${label} (double-clic pour ouvrir)`}
            className="flex w-[90px] flex-col items-center gap-1.5"
          >
            <AppTile id={tile} size={56} />
            <span className={`rounded px-1.5 text-xs font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.35)] ${selIcon === label ? "bg-prune [text-shadow:none]" : ""}`}>
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* ---------- Notification ---------- */}
      {notif && (
        <div className={`absolute right-3 top-[38px] z-[4000] flex w-[330px] items-start gap-3 rounded-[18px] px-3.5 py-3 shadow-[0_10px_30px_rgba(42,27,36,0.18)] ${GLASS}`}>
          <button
            type="button"
            onClick={() => {
              setNotif(false);
              open("assistante");
            }}
            className="flex flex-1 items-start gap-3 text-left"
          >
            <AppTile id="assistante" size={38} shadow={false} />
            <span className="flex flex-1 flex-col gap-0.5 text-[13px]">
              <span className="flex justify-between">
                <strong>Assistante</strong>
                <span className="text-xs text-[#6B5560]">maintenant</span>
              </span>
              <span className="leading-[1.4]">Bonjour ! Une question sur le parcours d&apos;Hermine ? Je te réponds tout de suite.</span>
            </span>
          </button>
          <button type="button" onClick={() => setNotif(false)} aria-label="Fermer la notification" className="-mr-1 -mt-1 rounded-full p-1 text-[#6B5560] hover:bg-black/5">
            <X size={14} />
          </button>
        </div>
      )}

      {/* ---------- Fenêtres ---------- */}
      {visible.map((w) => {
        const d = DEFAULTS[w.id];
        const rect = w.max ? { left: 8, top: MENUBAR + 8, width: "calc(100% - 16px)", height: `calc(100% - ${MENUBAR + DOCK_SPACE}px)` } : { left: w.x, top: w.y, width: w.w, height: w.h };
        const isFront = front?.id === w.id;
        return (
          <section
            key={w.id}
            role="dialog"
            aria-label={d.title}
            onPointerDown={() => !isFront && focus(w.id)}
            className="absolute flex flex-col overflow-hidden rounded-xl shadow-[0_24px_60px_rgba(42,27,36,0.38),0_0_0_0.5px_rgba(42,27,36,0.25)]"
            style={{ ...rect, zIndex: w.z, background: d.bg ?? "#FFFFFF" }}
          >
            <div
              onPointerDown={(e) => startDrag(e, w)}
              onPointerMove={onDrag}
              onPointerUp={() => (drag.current = null)}
              onDoubleClick={() => patch(w.id, { max: !w.max })}
              className={`relative flex h-11 shrink-0 cursor-default items-center gap-3.5 border-b border-[#E6D9E2] bg-[#FAF6F9]/95 px-3.5 ${isFront ? "" : "opacity-80"}`}
            >
              <TrafficLights title={d.title} onClose={() => close(w.id)} onMin={() => patch(w.id, { min: true })} onMax={() => patch(w.id, { max: !w.max })} />
              <strong className="pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px]">{d.title}</strong>
              <div className="ml-auto flex items-center gap-3 text-[#5A4752]" onPointerDown={(e) => e.stopPropagation()}>
                {toolbar[w.id]}
              </div>
            </div>
            <div className="relative min-h-0 flex-1 select-text">{body(w.id)}</div>
          </section>
        );
      })}

      {/* ---------- Dock ---------- */}
      <nav
        aria-label="Dock"
        onMouseLeave={() => setHover(null)}
        className={`absolute bottom-1.5 left-1/2 z-[4500] flex -translate-x-1/2 items-end gap-2 rounded-[20px] border border-white/55 px-2.5 pb-[3px] pt-[7px] shadow-[0_10px_30px_rgba(42,27,36,0.22)] ${GLASS}`}
      >
        {DOCK.map((id, k) => {
          if (id === "|") return <span key={k} className="mx-[3px] mb-2.5 h-11 w-px bg-ink/20" aria-hidden="true" />;
          const size = sizeFor(id);
          const running = wins.some((w) => w.id === id);
          const name = id === "accueil" ? "Accueil du site" : APPS[id].label;
          const inner = (
            <>
              {hover === flat.indexOf(id) && (
                <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink/80 px-2.5 py-1 text-xs font-medium text-white">
                  {name}
                </span>
              )}
              <AppTile id={id} size={size} shadow={false} style={{ transition: "width 0.15s ease, height 0.15s ease" }} />
              <span className={`h-1 w-1 rounded-full ${running ? "bg-ink/75" : "bg-transparent"}`} aria-hidden="true" />
            </>
          );
          const cls = "relative flex flex-col items-center gap-[3px]";
          const events = { onMouseEnter: () => setHover(flat.indexOf(id)), onFocus: () => setHover(flat.indexOf(id)), onBlur: () => setHover(null) };
          if (id === "accueil")
            return (
              <Link key={id} href="/" aria-label={name} className={cls} {...events}>
                {inner}
              </Link>
            );
          if (EXTERNAL[id])
            return (
              <a key={id} href={EXTERNAL[id]} target="_blank" rel="noopener noreferrer" aria-label={name} className={cls} {...events}>
                {inner}
              </a>
            );
          return (
            <button key={id} type="button" aria-label={name} onClick={() => launchDock(id)} className={cls} {...events}>
              {inner}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
