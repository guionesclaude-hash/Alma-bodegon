import { DEFAULT_CATEGORY_ID, formatPrice, menuCategories } from "@/data/almaMenu";
import { cn } from "@/lib/utils";

interface MenuSectionProps {
  activeId: string | undefined;
  onSelect: (id: string) => void;
}

export function MenuSection({ activeId, onSelect }: MenuSectionProps) {
  const active =
    menuCategories.find((c) => c.id === activeId) ??
    menuCategories.find((c) => c.id === DEFAULT_CATEGORY_ID) ??
    menuCategories[0];
  if (!active) return null;

  return (
    <section id="carta" className="bg-parchment" aria-labelledby="carta-title">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-xs font-bold tracking-[0.3em] text-wood uppercase">Precios actualizados</p>
        <h2 id="carta-title" className="mt-2 text-3xl font-semibold sm:text-4xl">
          La Carta
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Elegí una categoría para ver todos los platos y sus precios. Pagando en efectivo tenés 10% OFF.
        </p>

        <div
          role="tablist"
          aria-label="Categorías de la carta"
          className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:px-0"
        >
          {menuCategories.map((category) => {
            const selected = category.id === active.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={selected}
                aria-controls="carta-panel"
                onClick={() => onSelect(category.id)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:ring-3 focus-visible:ring-copper focus-visible:outline-hidden",
                  selected
                    ? "border-navy bg-navy text-cream"
                    : "border-wood/30 bg-cream text-ink hover:border-copper hover:text-wood",
                )}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        <div
          id="carta-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="mt-6 rounded-xl border border-border bg-cream p-5 shadow-card sm:p-8"
        >
          <h3 className="text-2xl font-semibold">{active.name}</h3>
          {active.note && <p className="mt-2 text-sm text-muted-foreground">{active.note}</p>}

          <div className={cn("mt-6 grid gap-x-12 gap-y-8", active.groups.length > 1 && "md:grid-cols-2")}>
            {active.groups.map((group, index) => (
              <div key={group.title ?? index}>
                {group.title && (
                  <h4 className="mb-3 border-b border-wood/25 pb-2 text-xs font-bold tracking-[0.25em] text-wood uppercase">
                    {group.title}
                  </h4>
                )}
                <ul className={cn("grid gap-x-12", active.groups.length === 1 && "md:grid-cols-2")}>
                  {group.items.map((item) => (
                    <li key={item.name} className="border-b border-dashed border-wood/20 py-3">
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                        <span className="min-w-0 font-medium">{item.name}</span>
                        <span className="font-display text-lg font-semibold text-wood tabular-nums">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      {item.description && (
                        <p className="mt-1 max-w-prose text-sm text-muted-foreground">{item.description}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
