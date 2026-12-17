import { createFileRoute } from "@tanstack/react-router";

import { ExecutiveMenuSection } from "@/components/ExecutiveMenuSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { LocationContactSection } from "@/components/LocationContactSection";
import { MenuSection } from "@/components/MenuSection";
import { PromoBanner } from "@/components/PromoBanner";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SiteHeader } from "@/components/SiteHeader";

const TITLE = "ALMA Bodegón — Lo simple, bien hecho | Villa Ballester";
const DESCRIPTION =
  "Bodegón en Lacroze 5141, Villa Ballester. Carta completa con precios, menú ejecutivo de lunes a viernes, 10% OFF en efectivo y 2x1 en Tardes Felices.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => {
    const categoria = search["categoria"];
    return typeof categoria === "string" && categoria ? { categoria } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { categoria } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <div className="overflow-x-clip">
      <SiteHeader />
      <main>
        <HeroSection />
        <PromoBanner />
        <ExecutiveMenuSection />
        <MenuSection
          activeId={categoria}
          onSelect={(id) =>
            void navigate({
              to: ".",
              search: (prev) => ({ ...prev, categoria: id }),
              replace: true,
              resetScroll: false,
            })
          }
        />
        <GallerySection />
        <ReviewsSection />
        <LocationContactSection />
      </main>
      <Footer />
    </div>
  );
}
