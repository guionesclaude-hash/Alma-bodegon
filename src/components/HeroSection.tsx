import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { MapPin, UtensilsCrossed } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Barrel } from "@/components/Barrel";
import { business } from "@/data/almaMenu";

type Stage = "rolling" | "settle" | "reveal" | "done";

// Secuencia total: 2.200 ms. Solo transform y opacity.
const SETTLE_AT = 1250;
const REVEAL_AT = 1550;
const DONE_AT = 2200;

const barrelVariants: Variants = {
  start: { x: "-35vw", rotate: -210, opacity: 0, scale: 1 },
  rolling: {
    x: 0,
    rotate: 0,
    opacity: 1,
    transition: { duration: SETTLE_AT / 1000, ease: [0.16, 1, 0.3, 1] },
  },
  settle: {
    x: 0,
    opacity: 1,
    scale: [1, 1.03, 0.99, 1],
    rotate: [0, 3, -1.5, 0],
    transition: { duration: 0.3, ease: "easeOut" },
  },
  reveal: {
    x: 0,
    rotate: 0,
    scale: 1.6,
    opacity: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>("rolling");
  const [skipped, setSkipped] = useState(false);
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setSkipped(true);
    setStage("done");
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setStage("done");
      return;
    }
    timers.current = [
      window.setTimeout(() => setStage("settle"), SETTLE_AT),
      window.setTimeout(() => setStage("reveal"), REVEAL_AT),
      window.setTimeout(() => setStage("done"), DONE_AT),
    ];
    // Cualquier interacción salta la entrada; nunca se bloquea el scroll ni los toques.
    const events = ["wheel", "touchstart", "pointerdown", "keydown", "scroll"] as const;
    events.forEach((name) => window.addEventListener(name, finish, { passive: true, once: true }));
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      events.forEach((name) => window.removeEventListener(name, finish));
    };
  }, [reduceMotion, finish]);

  const showHero = stage === "reveal" || stage === "done";

  return (
    <section
      id="inicio"
      className="relative isolate overflow-x-clip bg-navy text-cream"
      aria-label="ALMA Bodegón"
    >
      <AnimatePresence>
        {stage !== "done" && (
          <motion.div
            key="barrel"
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <motion.div
              data-testid="barrel-intro"
              className="size-40 will-change-transform sm:size-52"
              variants={barrelVariants}
              initial="start"
              animate={stage}
            >
              <Barrel className="size-full object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="mx-auto flex min-h-[78svh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center"
        initial={false}
        animate={showHero ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: skipped ? 0.25 : 0.55, ease: "easeOut" }}
      >
        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          ALMA <span className="text-copper">Bodegón</span>
        </h1>
        <p className="mt-4 font-display text-2xl italic text-cream/90 sm:text-3xl">{business.slogan}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#carta"
            className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3 text-base font-semibold text-navy transition-colors hover:bg-amber focus-visible:ring-3 focus-visible:ring-amber focus-visible:outline-hidden"
          >
            <UtensilsCrossed className="size-4" aria-hidden="true" />
            Ver Carta
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-3 text-base font-semibold text-cream transition-colors hover:border-amber hover:text-amber focus-visible:ring-3 focus-visible:ring-amber focus-visible:outline-hidden"
          >
            <MapPin className="size-4" aria-hidden="true" />
            Cómo llegar / Contacto
          </a>
        </div>
      </motion.div>
    </section>
  );
}
