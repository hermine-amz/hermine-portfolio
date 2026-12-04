import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/site";
import { getContributions } from "@/lib/github";

const LEVELS = ["#EFE7EE", "#DDBFD8", "#B987B0", "#9A4F8C", "#6E2F63"];
const dateFmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Grille de contributions GitHub, avec les vraies données du profil. */
export default async function GitHubGraph() {
  const data = await getContributions(PROFILE.githubUser);
  // Jour de la semaine de la première case (0 = dimanche) et nombre de colonnes.
  const offset = data ? new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay() : 0;
  const weeks = data ? Math.ceil((offset + data.days.length) / 7) : 0;

  return (
    <section className="flex flex-col gap-5 rounded-[28px] bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <strong className="text-[22px] font-extrabold">Mon activité GitHub</strong>
        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-prune"
        >
          {data
            ? `${data.total.toLocaleString("fr-FR")} contributions sur les 12 derniers mois`
            : `@${PROFILE.githubUser}`}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
      {data ? (
        <div className="overflow-x-auto">
          <div
            className="grid min-w-[640px] grid-flow-col gap-[3px] sm:gap-1"
            style={{ gridTemplateRows: "repeat(7, auto)", gridTemplateColumns: `repeat(${weeks}, 1fr)` }}
            role="img"
            aria-label={`${data.total} contributions GitHub sur les 12 derniers mois`}
          >
            {data.days.map((d, i) => (
              <i
                key={d.date}
                className="aspect-square rounded-[3px]"
                style={{
                  background: LEVELS[d.level] ?? LEVELS[0],
                  // La première colonne commence au bon jour de la semaine.
                  gridRowStart: i === 0 ? offset + 1 : undefined,
                }}
                title={`${d.count} contribution${d.count > 1 ? "s" : ""} le ${dateFmt.format(new Date(`${d.date}T00:00:00Z`))}`}
              />
            ))}
          </div>
        </div>
      ) : (
        <p className="text-[15px] text-muted">Le calendrier de contributions est momentanément indisponible.</p>
      )}
    </section>
  );
}
