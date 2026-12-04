const LEVELS = ["#EFE7EE", "#DDBFD8", "#B987B0", "#9A4F8C", "#6E2F63"];

/**
 * Grille de contributions GitHub.
 * Pour l'instant : données d'exemple. À brancher sur l'API GitHub une fois ton pseudo connu.
 */
export default function GitHubGraph() {
  const cells = Array.from({ length: 364 }, (_, i) => LEVELS[(i * 7 + (i % 5) * 3 + Math.floor(i / 9)) % 5]);
  return (
    <section className="flex flex-col gap-5 rounded-[28px] bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <strong className="text-[22px] font-extrabold">Mon activité GitHub</strong>
        <span className="text-sm text-muted">[X] contributions en 2026</span>
      </div>
      <div className="overflow-x-auto">
        <div className="grid grid-flow-col gap-1" style={{ gridTemplateRows: "repeat(7, 12px)", gridAutoColumns: "12px" }} aria-hidden="true">
          {cells.map((c, i) => (
            <i key={i} className="rounded-[3px]" style={{ background: c }} />
          ))}
        </div>
      </div>
    </section>
  );
}
