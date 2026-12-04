import {
  siLaravel, siPhp, siReact, siNextdotjs, siNodedotjs, siTypescript, siJavascript, siWordpress, siMysql,
  siFlutter, siDart, siPython, siDocker, siGit, siGithub, siTrello, siFfmpeg, siDavinciresolve,
  siElevenlabs, siTailwindcss, siClaude,
} from "simple-icons";

type SimpleIcon = { path: string; hex: string; title: string };

// Logos officiels (Simple Icons). Les outils absents de la bibliothèque gardent un monogramme.
const LOGOS: Record<string, SimpleIcon> = {
  Laravel: siLaravel, PHP: siPhp, React: siReact, "Next.js": siNextdotjs, "Node.js": siNodedotjs,
  TypeScript: siTypescript, JavaScript: siJavascript, WordPress: siWordpress, MySQL: siMysql,
  Flutter: siFlutter, Dart: siDart, Python: siPython, Docker: siDocker, Git: siGit, GitHub: siGithub,
  Trello: siTrello, FFmpeg: siFfmpeg, "DaVinci Resolve": siDavinciresolve, ElevenLabs: siElevenlabs,
  Tailwind: siTailwindcss, "Claude API": siClaude,
};

const MONO: Record<string, { bg: string; fg: string; text: string }> = {
  GPS: { bg: "#E8DCE6", fg: "#7A3A6F", text: "◎" },
  "QR Code": { bg: "#E8DCE6", fg: "#7A3A6F", text: "▦" },
  Algorithmique: { bg: "#E8DCE6", fg: "#7A3A6F", text: "{ }" },
  Statistiques: { bg: "#E8DCE6", fg: "#7A3A6F", text: "∑" },
  SEO: { bg: "#E8DCE6", fg: "#7A3A6F", text: "↗" },
  Runway: { bg: "#2A1B24", fg: "#FFFFFF", text: "Rw" },
  Kling: { bg: "#6E56CF", fg: "#FFFFFF", text: "K" },
  CapCut: { bg: "#2A1B24", fg: "#FFFFFF", text: "Cc" },
  Whisper: { bg: "#10A37F", fg: "#FFFFFF", text: "Wh" },
  FedaPay: { bg: "#1A8C5B", fg: "#FFFFFF", text: "Fp" },
};

// Logos très clairs : on les pose sur fond sombre pour qu'ils restent lisibles.
const DARK_TILE = new Set(["Next.js", "GitHub", "ElevenLabs", "JavaScript"]);

export function ToolLogo({ name, size = 24 }: { name: string; size?: number }) {
  const icon = LOGOS[name];
  if (icon) {
    const dark = DARK_TILE.has(name);
    return (
      <span
        className="inline-flex shrink-0 items-center justify-center rounded-[8px]"
        style={{ width: size, height: size, background: dark ? "#2A1B24" : "#FFFFFF", boxShadow: dark ? "none" : "inset 0 0 0 1px #EFE4EE" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" width={size * 0.62} height={size * 0.62} fill={dark ? (name === "JavaScript" ? "#F7DF1E" : "#FFFFFF") : `#${icon.hex}`}>
          <path d={icon.path} />
        </svg>
      </span>
    );
  }
  const m = MONO[name] ?? { bg: "#E8DCE6", fg: "#7A3A6F", text: name.slice(0, 2) };
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-[8px] text-[9px] font-extrabold"
      style={{ width: size, height: size, background: m.bg, color: m.fg }}
      aria-hidden="true"
    >
      {m.text}
    </span>
  );
}

export function ToolChip({ name, small = false }: { name: string; small?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-[7px] whitespace-nowrap rounded-full border border-[#EFE4EE] bg-[#FBF8FB] py-[3px] pl-[3px] pr-[11px] font-semibold text-ink ${small ? "text-[12px]" : "text-[13px]"}`}
    >
      <ToolLogo name={name} size={small ? 20 : 24} />
      {name}
    </span>
  );
}

export function ToolList({ names, small = false }: { names: string[]; small?: boolean }) {
  return (
    <div className={`flex flex-wrap ${small ? "gap-1.5" : "gap-2"}`}>
      {names.map((n) => (
        <ToolChip key={n} name={n} small={small} />
      ))}
    </div>
  );
}
