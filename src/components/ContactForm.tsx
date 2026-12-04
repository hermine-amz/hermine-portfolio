"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { CONTACT_REASONS } from "@/data/site";

type State = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [reason, setReason] = useState(CONTACT_REASONS[0]);
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, reason }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Envoi impossible.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Envoi impossible.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="flex flex-col gap-3 rounded-[28px] bg-white p-8" role="status">
        <strong className="text-2xl font-extrabold">Message envoyé, merci !</strong>
        <p className="text-muted">Je te réponds sous 24 h, souvent le jour même.</p>
      </div>
    );
  }

  const field = "w-full rounded-2xl border-[1.5px] border-line bg-cloud px-4 py-3.5 text-base outline-none focus:border-prune";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-[28px] bg-white p-6 sm:p-9">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-bold">C&apos;est pour…</legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_REASONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setReason(r)}
              aria-pressed={reason === r}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${reason === r ? "bg-prune text-white" : "bg-lilac text-prune-dark hover:bg-line"}`}
            >
              {r}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-bold">
          Ton nom
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-bold">
          Ton e-mail
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm font-bold">
        Ton message
        <textarea name="message" required rows={6} placeholder="Décris ton projet ou ta question en quelques lignes." className={`${field} resize-y font-normal`} />
      </label>
      {/* Piège à robots : champ invisible pour les humains */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state === "error" && (
        <p className="text-sm font-semibold text-[#B3261E]" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-prune px-7 py-3.5 font-semibold text-white hover:bg-prune-dark disabled:opacity-60"
      >
        <Send size={16} /> {state === "sending" ? "Envoi…" : "Envoyer"}
      </button>
    </form>
  );
}
