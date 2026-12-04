import { PROFILE } from "@/data/site";

/**
 * Envoi du formulaire de contact par e-mail via Resend (https://resend.com).
 * Variables d'environnement : RESEND_API_KEY, et optionnellement CONTACT_FROM (expéditeur vérifié).
 */
export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Piège à robots rempli : on fait semblant que tout va bien.
  if (typeof data.website === "string" && data.website) return Response.json({ ok: true });

  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = str(data.name, 120);
  const email = str(data.email, 200);
  const message = str(data.message, 5000);
  const reason = str(data.reason, 80);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Merci de remplir ton nom, un e-mail valide et ton message." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return Response.json(
      { error: `Le formulaire n'est pas encore branché. Écris directement à ${PROFILE.email}` },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [PROFILE.email],
      reply_to: email,
      subject: `[Portfolio] ${reason || "Message"} — ${name}`,
      text: `De : ${name} <${email}>\nSujet : ${reason}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("Resend", res.status, await res.text());
    return Response.json({ error: `Envoi impossible pour le moment. Écris directement à ${PROFILE.email}` }, { status: 502 });
  }
  return Response.json({ ok: true });
}
