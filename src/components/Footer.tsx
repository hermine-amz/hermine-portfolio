import Link from "next/link";
import { PROFILE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="flex flex-col-reverse items-center gap-2.5 pb-28 pt-2 text-center text-[13px] text-muted sm:flex-row sm:flex-wrap sm:justify-between sm:pb-8 sm:text-sm">
      <span>
        © 2026 {PROFILE.fullName} · {PROFILE.city}<span className="hidden sm:inline">, {PROFILE.country}</span>
      </span>
      <span className="flex gap-[18px] sm:gap-5">
        <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-prune">GitHub</a>
        <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-prune">LinkedIn</a>
        <Link href="/bureau" className="hover:text-prune">Mode bureau</Link>
        <Link href="/mentions-legales" className="hover:text-prune">Mentions légales</Link>
      </span>
    </footer>
  );
}
