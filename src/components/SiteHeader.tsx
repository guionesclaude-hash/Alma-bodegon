import { MessageCircle } from "lucide-react";

import { business } from "@/data/almaMenu";

const LINKS = [
  { href: "#promos", label: "Promos" },
  { href: "#ejecutivo", label: "Menú ejecutivo" },
  { href: "#carta", label: "Carta" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#contacto", label: "Contacto" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-cream/10 bg-navy/95 text-cream backdrop-blur-sm">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:flex sm:justify-between">
        <a href="#inicio" className="min-w-0 truncate font-display text-lg font-semibold tracking-wide">
          ALMA <span className="text-copper">Bodegón</span>
        </a>
        <nav aria-label="Secciones" className="hidden items-center gap-6 text-sm font-medium md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-cream/80 transition-colors hover:text-amber">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={business.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-copper px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-amber"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </header>
  );
}
