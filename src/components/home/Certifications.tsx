"use client";

import { useState } from "react";
import { CERTS } from "@/data/site";

export default function Certifications() {
  const issuers = ["Toutes", ...Array.from(new Set(CERTS.map((c) => c.issuer)))];
  const [filter, setFilter] = useState("Toutes");
  const list = filter === "Toutes" ? CERTS : CERTS.filter((c) => c.issuer === filter);

  return (
    <div className="flex flex-col gap-6">
      <div className="-mr-4 flex gap-2 overflow-x-auto pb-1 sm:mr-0 sm:flex-wrap" role="group" aria-label="Filtrer par organisme">
        {issuers.map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => setFilter(i)}
            aria-pressed={filter === i}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${filter === i ? "bg-ink text-white" : "bg-white hover:text-prune"}`}
          >
            {i}
          </button>
        ))}
      </div>
      <div className="-mr-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mr-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible">
        {list.map((c) => (
          <div key={c.name} className="flex w-[240px] shrink-0 snap-start flex-col gap-3 rounded-[22px] bg-white p-[22px] sm:w-auto">
            <div className="h-[52px] w-[52px] rounded-[14px] bg-lilac" aria-hidden="true" />
            <strong className="text-base leading-snug">{c.name}</strong>
            <span className="text-[13px] text-muted">
              {c.issuer} · {c.date}
            </span>
            <a href={c.url} className="text-sm font-semibold text-prune">
              Vérifier le badge →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
