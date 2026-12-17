import plato1 from "@/assets/alma-plato-1.png.asset.json";
import plato2 from "@/assets/alma-plato-2.png.asset.json";
import plato3 from "@/assets/alma-plato-3.png.asset.json";
import plato4 from "@/assets/alma-plato-4.png.asset.json";
import plato5 from "@/assets/alma-plato-5.png.asset.json";
import plato6 from "@/assets/alma-plato-6.png.asset.json";
import plato7 from "@/assets/alma-plato-7.png.asset.json";

const PHOTOS = [
  { src: plato4.url, alt: "Milanesa con limón y fetuccini" },
  { src: plato2.url, alt: "Milanesa con huevos fritos y papas fritas" },
  { src: plato5.url, alt: "Pasta con estofado" },
  { src: plato6.url, alt: "Empanadas con salsa y limón" },
  { src: plato7.url, alt: "Carne a la plancheta" },
  { src: plato3.url, alt: "Ensalada de rúcula, queso y tomates" },
  { src: plato1.url, alt: "Fetuccini con boloñesa" },
];

export function GallerySection() {
  return (
    <section className="bg-navy text-cream" aria-labelledby="galeria-title">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <p className="text-xs font-bold tracking-[0.3em] text-amber uppercase">De la cocina a la mesa</p>
        <h2 id="galeria-title" className="mt-2 text-3xl font-semibold sm:text-4xl">
          Platos de la casa
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {PHOTOS.map((photo) => (
            <li key={photo.src} className="aspect-square overflow-hidden rounded-lg border border-cream/10">
              <img
                src={photo.src}
                alt={photo.alt}
                width={240}
                height={240}
                loading="lazy"
                className="size-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
