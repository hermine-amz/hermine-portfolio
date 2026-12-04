"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Monitor, Smartphone, X } from "lucide-react";
import { NAV } from "@/data/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Logo() {
  return (
    <Link
      href="/"
      className="text-[17px] font-extrabold sm:text-lg"
      aria-label="Accueil"
    >
      hermine<span className="text-prune">.</span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  // Le menu mémorise la page où il a été ouvert : changer de page le referme.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <header className="sticky top-3 z-40 sm:top-5">
      <div className="flex items-center justify-between gap-3 rounded-full border border-white/70 bg-white/55 shadow-[0_8px_30px_rgba(42,27,36,0.08)] backdrop-blur-xl backdrop-saturate-150 py-1.5 pl-[18px] pr-1.5 sm:py-2.5 sm:pl-6 sm:pr-3">
        <Logo />
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 text-[15px] font-medium md:flex"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2.5 ${isActive(pathname, item.href) ? "bg-lilac text-prune" : "hover:text-prune"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/bureau"
            title="Mode bureau : le portfolio façon ordinateur"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-lilac text-prune hover:bg-line"
          >
            <Monitor size={19} aria-hidden="true" />
            <span className="sr-only">Mode bureau</span>
          </Link>
          <Link
            href="/contact"
            className={`hidden rounded-full px-[22px] py-3 text-[15px] font-semibold text-white md:inline-flex ${pathname.startsWith("/contact") ? "bg-ink" : "bg-prune hover:bg-prune-dark"}`}
          >
            Me contacter
          </Link>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/bureau"
            title="Mode iPhone : le portfolio façon téléphone"
            className="flex h-11 items-center gap-1.5 rounded-full bg-lilac px-3.5 text-sm font-semibold text-prune"
          >
            <Smartphone size={18} aria-hidden="true" />
            Mode iPhone
          </Link>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-lilac text-prune"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="absolute left-0 right-0 top-[calc(100%+8px)] flex flex-col gap-1 rounded-3xl border border-white/70 bg-white/70 p-3 backdrop-blur-xl backdrop-saturate-150 shadow-[0_20px_50px_rgba(42,27,36,0.15)] md:hidden"
        >
          {[
            ...NAV,
            { href: "/contact", label: "Contact" },
            { href: "/cv", label: "CV" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-2xl px-4 py-3 text-base font-semibold ${isActive(pathname, item.href) ? "bg-lilac text-prune" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
