"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE, ROTATING_WORDS } from "@/data/site";

// Abonnement à l'horloge : rafraîchit toutes les 30 s, sans setState dans un effet.
function subscribeClock(cb: () => void) {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
}

/** "Bonjour" de 5 h à 18 h chez le visiteur, "Bonsoir" sinon. */
export function Greeting() {
  const word = useSyncExternalStore(
    subscribeClock,
    () => {
      const h = new Date().getHours();
      return h >= 5 && h < 18 ? "Bonjour" : "Bonsoir";
    },
    () => "Bonjour",
  );
  return <>{word}</>;
}

const cotonouFmt = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: PROFILE.timezone });

/** Heure actuelle à Cotonou. */
export function CotonouTime() {
  const time = useSyncExternalStore(subscribeClock, () => cotonouFmt.format(new Date()), () => "--:--");
  return <>{time}</>;
}

/** "Je cherche constamment à …" avec le mot qui change. */
// Le plus long mot réserve la place : la phrase ne bouge pas quand le mot change.
const LONGEST = ROTATING_WORDS.reduce((a, b) => (b.length > a.length ? b : a), "");
const WORD_CLS = "col-start-1 row-start-1 font-bold text-prune underline decoration-2 underline-offset-[5px]";

export function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % ROTATING_WORDS.length), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    // Les deux mots partagent la même case de grille : l'ancien descend et
    // sort pendant que le nouveau arrive d'en haut, en même temps.
    <span className="inline-grid overflow-hidden pb-[7px] align-baseline">
      <span aria-hidden="true" className={`${WORD_CLS} invisible`}>{LONGEST}</span>
      <AnimatePresence initial={false}>
        <motion.strong
          key={ROTATING_WORDS[i]}
          initial={{ y: "-110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "110%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={WORD_CLS}
        >
          {ROTATING_WORDS[i]}
        </motion.strong>
      </AnimatePresence>
    </span>
  );
}
