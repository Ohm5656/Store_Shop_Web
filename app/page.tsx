import { CollectionShowcase } from "@/components/sections/collection-showcase";
import { HeroSection } from "@/components/sections/hero-section";
import { ProductRail } from "@/components/sections/product-rail";
import { SplitFeature } from "@/components/sections/split-feature";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Container } from "@/components/ui/container";
import { TypewriterTitle } from "@/components/ui/typewriter-title";
import { trustPoints } from "@/data/mock-store";
import { getFeaturedCollections, getFeaturedProducts } from "@/lib/store";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const featuredCollections = getFeaturedCollections();

  return (
    <main className="pb-8">
      <HeroSection
        image="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1800&q=80"
        eyebrow="Editorial Spring Edit"
        title="Elevated silhouettes for a quieter kind of luxury."
        description="A client-ready storefront concept inspired by the original Shopify theme's hero-led, editorial layout and rebuilt in a cleaner Next.js architecture."
        primaryCta={{ label: "Shop the collection", href: "/collections" }}
        secondaryCta={{ label: "View best sellers", href: "/collections/best-sellers" }}
      />

      <ProductRail
        eyebrow="Featured edit"
        title="The modern occasion wardrobe"
        description="Structured dresses, refined co-ords, and versatile tops presented in a quieter horizontal browsing pattern with auto-slide, drag, and snap."
        products={featuredProducts}
        cta={{ label: "Browse collection", href: "/collections/featured" }}
      />

      <CollectionShowcase collections={featuredCollections} />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[var(--color-ink)] px-6 py-12 text-white sm:px-10 lg:px-14">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/58">OUR POINT OF VIEW</p>
            <h2 className="mt-5 max-w-5xl font-display text-[2.75rem] leading-[0.94] tracking-[0.01em] text-white sm:text-[4rem]">
              <TypewriterTitle
                text="Discover a curated collection where sophistication meets simplicity."
                threshold={0.4}
              />
            </h2>
            <p className="mt-6 max-w-3xl text-sm leading-8 text-white/68 sm:text-base">
              The original theme leaned on clean pull quotes and editorial storytelling. Here, that becomes a more
              polished brand statement block designed for conversion and clarity.
            </p>
          </div>
        </Container>
      </section>

      <SplitFeature
        image="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80"
        eyebrow="Timeless designs"
        title="Tailoring that feels effortless, not severe."
        description="Premium separates and complete sets designed to anchor a capsule wardrobe while still feeling directional enough for fashion-led merchandising."
        href="/collections/sets"
      />

      <TrustStrip items={trustPoints} />
    </main>
  );
}
