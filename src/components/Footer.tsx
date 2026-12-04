import Link from "next/link";
import { PROFILE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="pb-24 sm:pb-8">
      <div className="flex flex-col-reverse items-center gap-2.5 rounded-[28px] border border-white/70 bg-white/55 px-6 py-5 text-center text-[13px] text-muted shadow-[0_8px_30px_rgba(42,27,36,0.08)] backdrop-blur-xl backdrop-saturate-150 sm:flex-row sm:flex-wrap sm:justify-between sm:rounded-full sm:px-8 sm:py-4 sm:text-sm">
        <span>
          © 2026 {PROFILE.fullName} · {PROFILE.city}<span className="hidden sm:inline">, {PROFILE.country}</span>
        </span>
        <span className="flex flex-wrap justify-center gap-x-[18px] gap-y-1.5 whitespace-nowrap sm:gap-x-5">
          <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-prune">GitHub</a>
          <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-prune">LinkedIn</a>
          <Link href="/bureau" className="hover:text-prune">Mode bureau</Link>
          <Link href="/mentions-legales" className="hover:text-prune">Mentions légales</Link>
        </span>
      </div>
    </footer>
  );
}
