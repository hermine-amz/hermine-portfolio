"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { SUGGESTIONS, useChat } from "@/components/useChat";

export default function ChatBubble() {
  const [open, setOpen] = useState(false);
  const chat = useChat();
  const { messages, loading } = chat;
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function send(text: string) {
    if (!text.trim() || loading) return;
    setInput("");
    chat.send(text);
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Assistante d'Hermine"
          className="fixed bottom-24 right-4 z-50 flex h-[min(560px,calc(100dvh-140px))] w-[calc(100vw-32px)] max-w-[380px] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_70px_rgba(42,27,36,0.28)] sm:right-7"
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div className="flex flex-col">
              <strong className="text-[15px]">Assistante d&apos;Hermine</strong>
              <span className="text-xs text-muted">Répond en quelques secondes</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fermer" className="flex h-9 w-9 items-center justify-center rounded-full bg-lilac text-prune">
              <X size={18} />
            </button>
          </div>
          <div ref={listRef} className="flex flex-1 flex-col gap-2 overflow-y-auto bg-cloud p-4" aria-live="polite">
            {messages.map((m, i) => (
              <p
                key={i}
                className={`max-w-[82%] px-3.5 py-2.5 text-[15px] leading-snug ${m.role === "user" ? "self-end rounded-[18px_18px_4px_18px] bg-prune text-white" : "self-start rounded-[18px_18px_18px_4px] bg-white"}`}
              >
                {m.content}
              </p>
            ))}
            {loading && <p className="self-start rounded-[18px_18px_18px_4px] bg-white px-3.5 py-2.5 text-[15px] text-muted">…</p>}
          </div>
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 bg-cloud px-4 pb-3">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-line bg-white px-3 py-1.5 text-[13px] font-semibold text-prune">
                  {s}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-line p-3"
          >
            <label htmlFor="chat-input" className="sr-only">Ta question</label>
            <input
              id="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pose ta question…"
              maxLength={500}
              className="flex-1 rounded-full border border-line bg-white px-4 py-2.5 text-[15px] outline-none focus:border-prune"
            />
            <button type="submit" aria-label="Envoyer" disabled={loading} className="flex h-10 w-10 items-center justify-center rounded-full bg-prune text-white disabled:opacity-50">
              <ArrowRight size={18} strokeWidth={2.5} />
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Poser une question à mon assistante"
        className="fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center gap-2.5 rounded-full bg-ink text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(42,27,36,0.25)] sm:bottom-7 sm:right-7 sm:h-auto sm:w-auto sm:px-5 sm:py-3.5"
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
        <span className="hidden sm:inline">{open ? "Fermer" : "Pose-moi une question"}</span>
      </button>
    </>
  );
}
