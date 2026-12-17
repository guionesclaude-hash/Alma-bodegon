import { animate, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { business, reviews } from "@/data/almaMenu";

const TARGET = business.reviewsCounterTarget;

function ReviewsCounter() {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setValue(TARGET);
      return;
    }
    if (!inView) return;
    const controls = animate(0, TARGET, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => setValue(Math.round(latest)),
      onComplete: () => setValue(TARGET),
    });
    return () => controls.stop();
  }, [inView, reduceMotion]);

  return (
    <p ref={ref} className="font-display text-4xl font-semibold text-wood sm:text-5xl">
      <span className="sr-only">más de {TARGET} reseñas</span>
      <span aria-hidden="true" data-testid="reviews-counter" className="tabular-nums">
        más de {value} reseñas
      </span>
    </p>
  );
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export function ReviewsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="resenas" className="bg-background" aria-labelledby="resenas-title">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-xs font-bold tracking-[0.3em] text-wood uppercase">Lo que dicen en Google</p>
        <h2 id="resenas-title" className="mt-2 text-3xl font-semibold sm:text-4xl">
          Reseñas
        </h2>

        <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-4">
          <p className="inline-flex items-center gap-3 tabular-nums">
            <Star className="size-8 fill-copper text-copper" aria-hidden="true" />
            <span className="font-display text-4xl font-semibold sm:text-5xl">{business.rating}</span>
            <span className="text-sm text-muted-foreground">/ 5 en Google</span>
          </p>
          <ReviewsCounter />
        </div>

        <motion.ul
          className="mt-10 grid gap-5 sm:grid-cols-2"
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
        >
          {reviews.map((review) => (
            <motion.li
              key={review.author}
              variants={card}
              style={{ willChange: "transform, opacity" }}
              className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-card"
            >
              <p className="font-display text-lg font-semibold">{review.author}</p>
              <p className="mt-1 text-xs font-bold tracking-[0.2em] text-wood uppercase">
                {review.role ?? "Reseña en Google"}
              </p>
              <p className="mt-4 text-sm leading-relaxed">“{review.quote}”</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
