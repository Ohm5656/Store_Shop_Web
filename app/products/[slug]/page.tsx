import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductGallery } from "@/components/product/product-gallery";
import { ProductExitButton } from "@/components/product/product-exit-button";
import { RecentlyViewedTracker } from "@/components/product/recently-viewed-tracker";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { ProductRail } from "@/components/sections/product-rail";
import { Container } from "@/components/ui/container";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/store";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product not found"
    };
  }

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.images[0]]
    }
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug);

  return (
    <main className="pt-24 pb-8 sm:pt-28">
      <RecentlyViewedTracker slug={product.slug} />
      <section className="py-8 sm:py-10">
        <Container>
          <div className="mb-5 flex justify-end sm:mb-6">
            <div className="soft-enter">
              <ProductExitButton />
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div className="soft-enter-left">
              <ProductGallery title={product.title} images={product.images} />
            </div>
            <div className="soft-enter-right soft-enter-delay-2">
              <PurchasePanel product={product} />
            </div>
          </div>
        </Container>
      </section>

      <ProductRail
        eyebrow="You may also like"
        title="More from the Collection"
        description="A lightweight replacement for the reference theme's related-products section, kept intentionally simple for fast loading and easy extension."
        products={relatedProducts}
        cta={{ label: "Shop all", href: "/collections" }}
      />
    </main>
  );
}
