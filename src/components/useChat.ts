"use client";

import { useState } from "react";

export type ChatMsg = { role: "user" | "assistant"; content: string };

export const WELCOME: ChatMsg = {
  role: "assistant",
  content: "Bonjour ! Je connais le parcours, les projets et les disponibilités d'Hermine. Pose-moi ta question.",
};
export const SUGGESTIONS = ["Elle maîtrise Flutter ?", "Elle est disponible pour un stage ?", "Quels sont ses projets ?"];

/** Conversation avec l'assistante (/api/chat), partagée par la bulle du site et les modes bureau / iPhone. */
export function useChat() {
  const [messages, setMessages] = useState<ChatMsg[]>([WELCOME]);
  const [loading, setLoading] = useState(false);

  async function send(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    const next = [...messages, { role: "user" as const, content: q }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m !== WELCOME) }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      setMessages([...next, { role: "assistant", content: data.reply ?? data.error ?? "Désolée, je n'ai pas pu répondre." }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "La connexion a échoué. Réessaie dans un instant." }]);
    } finally {
      setLoading(false);
    }
  }

  return { messages, loading, send };
}
