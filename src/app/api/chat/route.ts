import Anthropic from "@anthropic-ai/sdk";
import { LANGUAGES, PROFILE, PROJECTS, SKILLS, TIMELINE } from "@/data/site";

// Le contexte est construit à partir des mêmes données que le site : une seule source de vérité.
const SYSTEM = `Tu es l'assistante du portfolio de ${PROFILE.fullName}, ${PROFILE.role} basée à ${PROFILE.city} (${PROFILE.country}).
Tu réponds aux visiteurs (recruteurs, clients) sur son parcours, ses projets et ses compétences.

Règles :
- Réponds en français (ou dans la langue du visiteur), en 2 à 4 phrases, chaleureuses et précises. Tutoiement.
- Appuie-toi uniquement sur les informations ci-dessous. Si tu ne sais pas, dis-le et propose d'écrire à Hermine via /contact.
- Ne donne jamais d'informations inventées (chiffres, dates, clients).
- Pour un projet, une mission ou un recrutement, oriente vers la page /contact (réponse sous ${PROFILE.responseTime}).

Profil : ${PROFILE.tagline}
Objectif : ${PROFILE.goal}.
Contact : ${PROFILE.email} · WhatsApp ${PROFILE.phone}.

Parcours :
${TIMELINE.map((s) => `- [${s.kind}] ${s.period} — ${s.title} (${s.place}) : ${s.desc}`).join("\n")}

Projets :
${PROJECTS.map((p) => `- ${p.title} (${p.context}, ${p.year}) : ${p.summary} Stack : ${p.stack.join(", ")}.`).join("\n")}

Compétences :
${SKILLS.map((s) => `- ${s.name} : ${s.items.join(", ")}`).join("\n")}

Langues : ${LANGUAGES.map((l) => `${l.name} (${l.level})`).join(", ")}.`;

const MAX_MESSAGES = 12;
const MAX_CHARS = 1000;

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: `L'assistante n'est pas encore activée. Écris directement à Hermine : ${PROFILE.email}` },
      { status: 503 },
    );
  }

  let messages: Anthropic.MessageParam[];
  try {
    const body = await req.json();
    messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter(
        (m: unknown): m is { role: "user" | "assistant"; content: string } =>
          typeof m === "object" &&
          m !== null &&
          ((m as { role?: unknown }).role === "user" || (m as { role?: unknown }).role === "assistant") &&
          typeof (m as { content?: unknown }).content === "string",
      )
      .slice(-MAX_MESSAGES)
      .map((m: { role: "user" | "assistant"; content: string }) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }
  // La conversation doit commencer par un message du visiteur.
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length) return Response.json({ error: "Message vide." }, { status: 400 });

  const client = new Anthropic();
  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 1024, // réponses volontairement courtes
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
      messages,
    });

    if (response.stop_reason === "refusal") {
      return Response.json({ reply: `Je ne peux pas répondre à ça. Pour toute question, écris à Hermine : ${PROFILE.email}` });
    }
    const reply = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    return Response.json({ reply: reply || "Je n'ai pas de réponse pour le moment. Essaie de reformuler ?" });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return Response.json({ error: "Beaucoup de questions en ce moment. Réessaie dans une minute." }, { status: 429 });
    }
    if (error instanceof Anthropic.APIError) {
      console.error("Claude API", error.status, error.message);
    } else {
      console.error(error);
    }
    return Response.json({ error: `Petit souci technique. Écris directement à Hermine : ${PROFILE.email}` }, { status: 502 });
  }
}
