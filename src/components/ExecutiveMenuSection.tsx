import { Clock, Coffee } from "lucide-react";

import { cashPrice, executiveMenu, formatPrice } from "@/data/almaMenu";

export function ExecutiveMenuSection() {
  return (
    <section id="ejecutivo" className="bg-background" aria-labelledby="ejecutivo-title">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-xs font-bold tracking-[0.3em] text-wood uppercase">Mediodía</p>
        <h2 id="ejecutivo-title" className="mt-2 text-3xl font-semibold sm:text-4xl">
          Menú Ejecutivo
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground tabular-nums">
          <li className="inline-flex items-center gap-2">
            <Clock className="size-4 text-copper" aria-hidden="true" />
            {executiveMenu.schedule}
          </li>
          <li className="inline-flex items-center gap-2">
            <Coffee className="size-4 text-copper" aria-hidden="true" />
            {executiveMenu.includes}
          </li>
        </ul>

        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {executiveMenu.options.map((option) => (
            <li key={option.name} className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-card">
              <h3 className="text-2xl font-semibold">{option.name}</h3>
              <p className="mt-3 flex items-baseline gap-3 tabular-nums">
                <span className="font-display text-3xl font-semibold">{formatPrice(option.price)}</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-wood tabular-nums">
                {formatPrice(cashPrice(option.price))} en efectivo
              </p>
              <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
                {option.dishes.map((dish) => (
                  <li key={dish} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                    {dish}
                  </li>
                ))}
              </ul>
              {option.sides && (
                <p className="mt-4 text-sm text-muted-foreground">
                  Con guarnición a elección: {option.sides.join(", ").toLowerCase()}.
                </p>
              )}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-muted-foreground tabular-nums">
          Adicionales opcionales:{" "}
          {executiveMenu.extras
            .map((extra) => `${extra.name.toLowerCase()} (+${formatPrice(extra.price)})`)
            .join(" o ")}
          .
        </p>
      </div>
    </section>
  );
}
