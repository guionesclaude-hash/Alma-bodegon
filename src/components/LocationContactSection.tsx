import { Clock, MapPin, MessageCircle, Navigation, ShoppingBag } from "lucide-react";

import salonMesas from "@/assets/alma-salon-mesas.png.asset.json";
import salon from "@/assets/alma-salon.png.asset.json";
import { business, executiveMenu } from "@/data/almaMenu";

const PHOTOS = [
  { src: salon.url, alt: "Salón de ALMA Bodegón con mesas de madera" },
  { src: salonMesas.url, alt: "Mesas del salón con gente comiendo" },
];

export function LocationContactSection() {
  return (
    <section id="contacto" className="bg-parchment" aria-labelledby="contacto-title">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-xs font-bold tracking-[0.3em] text-wood uppercase">Te esperamos</p>
        <h2 id="contacto-title" className="mt-2 text-3xl font-semibold sm:text-4xl">
          Cómo llegar y contacto
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <MapPin className="mt-1 size-5 text-copper" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">Dirección</h3>
                <p className="mt-1 text-sm">{business.address}</p>
                <p className="mt-1 text-sm text-muted-foreground">Plus Code {business.plusCode}</p>
              </div>
            </div>

            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <Clock className="mt-1 size-5 text-copper" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">Horarios</h3>
                <ul className="mt-1 space-y-1 text-sm tabular-nums">
                  {business.hours.map((slot) => (
                    <li key={slot.time}>
                      {slot.days}, de {slot.time}
                    </li>
                  ))}
                </ul>
                <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                  Menú Ejecutivo: {executiveMenu.schedule.toLowerCase()}.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <ShoppingBag className="mt-1 size-5 text-copper" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">Modalidades</h3>
                <p className="mt-1 text-sm">{business.modes.join(" · ")}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={business.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-amber"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Cómo llegar
              </a>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-wood"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Escribinos por WhatsApp
              </a>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-4">
            {PHOTOS.map((photo) => (
              <li key={photo.src} className="aspect-[3/4] overflow-hidden rounded-xl border border-wood/20">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={165}
                  height={220}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
