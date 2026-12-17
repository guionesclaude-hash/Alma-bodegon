import { promos } from "@/data/almaMenu";

export function PromoBanner() {
  return (
    <section id="promos" className="bg-wood text-cream" aria-labelledby="promos-title">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-xs font-bold tracking-[0.3em] text-amber uppercase">Promociones</p>
        <h2 id="promos-title" className="mt-2 text-3xl font-semibold sm:text-4xl">
          Para aprovechar hoy
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {promos.map((promo) => (
            <li
              key={promo.id}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-xl border border-cream/15 bg-navy/40 p-5"
            >
              <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-copper text-center font-display text-xl leading-none font-bold text-navy tabular-nums">
                {promo.badge}
              </span>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold">{promo.title}</h3>
                <p className="mt-1 text-sm text-cream/80 tabular-nums">{promo.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
