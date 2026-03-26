import type { Metadata } from "next";
import Image from "next/image";

import { CollectionToolbar } from "@/components/sections/collection-toolbar";
import { ProductCard } from "@/components/product/product-card";
import { Container } from "@/components/ui/container";
import { getCollectionBySlug, getProductsForCollection, sortProducts } from "@/lib/store";
import type { ProductSort } from "@/types/store";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore Aurelle's luxury fashion collections, including dresses, sets, tops, and sale edits."
};

type CollectionsPageProps = {
  searchParams?: Promise<{
    sort?: string;
  }>;
};

function normalizeSort(sort?: string): ProductSort {
  switch (sort) {
    case "newest":
    case "price-asc":
    case "price-desc":
      return sort;
    default:
      return "featured";
  }
}

export default async function CollectionsPage({ searchParams }: CollectionsPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const activeSort = normalizeSort(resolvedSearchParams?.sort);
  const collection = getCollectionBySlug("all");
  const products = sortProducts(getProductsForCollection("all"), activeSort);

  if (!collection) {
    return null;
  }

  return (
    <main className="pt-24 sm:pt-28">
      <section className="py-8 sm:py-10">
        <Container>
          <div className="soft-enter grid gap-6 overflow-hidden rounded-[2rem] bg-[#efe6da] lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex items-center px-6 py-12 sm:px-10 lg:px-14">
              <div className="max-w-xl space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-muted)]">{collection.eyebrow}</p>
                <h1 className="font-display text-5xl tracking-[-0.05em] text-[var(--color-ink)] sm:text-6xl">{collection.title}</h1>
                <p className="text-sm leading-7 text-[var(--color-muted)] sm:text-base">{collection.description}</p>
              </div>
            </div>
            <div className="relative min-h-[18rem]">
              <Image src={collection.image} alt={collection.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-10">
        <Container className="space-y-8">
          <div className="soft-enter soft-enter-delay-2">
            <CollectionToolbar activeCollectionSlug="all" activeSort={activeSort} />
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-10 xl:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} animateInDelay={180 + index * 90} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
