"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
export function RotatingWord() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  // Le mot change même si les animations sont réduites : il s'échange alors
  // sans glisser.
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % ROTATING_WORDS.length), 1500);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.strong
          key={ROTATING_WORDS[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.2, ease: "easeOut" }}
          className="border-b-2 border-prune text-prune"
        >
          {ROTATING_WORDS[i]}
        </motion.strong>
      </AnimatePresence>
    </span>
  );
}
