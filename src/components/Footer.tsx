import { MessageCircle } from "lucide-react";

import { business } from "@/data/almaMenu";

export function Footer() {
  return (
    <footer className="bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="font-display text-2xl font-semibold">
            ALMA <span className="text-copper">Bodegón</span>
          </p>
          <p className="mt-2 font-display text-lg italic text-cream/80">{business.slogan}</p>
        </div>
        <div className="text-sm text-cream/80">
          <p className="font-semibold text-cream">Dónde estamos</p>
          <p className="mt-2">{business.address}</p>
        </div>
        <div className="text-sm text-cream/80">
          <p className="font-semibold text-cream">Contacto</p>
          <p className="mt-2">
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-copper px-4 py-2 font-semibold text-navy transition-colors hover:bg-amber"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          </p>
          <p className="mt-3">
            <a href={business.instagramHref} target="_blank" rel="noreferrer" className="hover:text-amber">
              Instagram {business.instagramHandle}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-cream/60">
          Toda la carta y las promociones se consultan en este sitio, sin enlaces a Google Drive ni descargas.
        </p>
      </div>
    </footer>
  );
}
