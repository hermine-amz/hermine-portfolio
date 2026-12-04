import { cacheLife } from "next/cache";

export type ContributionDay = { date: string; level: number; count: number };
export type Contributions = { total: number; days: ContributionDay[] };

/**
 * Contributions publiques des 12 derniers mois, lues sur la page publique
 * du calendrier GitHub (aucune clé nécessaire). Rafraîchies toutes les heures.
 * Renvoie null si GitHub ne répond pas : le site affiche alors un repli.
 */
export async function getContributions(user: string): Promise<Contributions | null> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(`https://github.com/users/${encodeURIComponent(user)}/contributions`, {
      headers: { "User-Agent": "portfolio-site" },
    });
    if (!res.ok) return null;
    const html = await res.text();

    // Texte des infobulles (« 3 contributions on … ») par identifiant de case.
    const counts = new Map<string, number>();
    for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      const n = /^(\d+)/.exec(m[2].trim());
      counts.set(m[1], n ? Number(n[1]) : 0);
    }

    const days: ContributionDay[] = [];
    for (const m of html.matchAll(/<td\b[^>]*>/g)) {
      const tag = m[0];
      const date = /data-date="([^"]+)"/.exec(tag)?.[1];
      const level = /data-level="(\d)"/.exec(tag)?.[1];
      const id = /\bid="([^"]+)"/.exec(tag)?.[1];
      if (!date || level === undefined) continue;
      days.push({ date, level: Number(level), count: (id && counts.get(id)) || 0 });
    }
    if (days.length === 0) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));

    const totalMatch = /([\d,.\s]+)\s*contributions?\s*in the last year/i.exec(html);
    const total = totalMatch
      ? Number(totalMatch[1].replace(/[^\d]/g, ""))
      : days.reduce((s, d) => s + d.count, 0);

    return { total, days };
  } catch {
    return null;
  }
}
