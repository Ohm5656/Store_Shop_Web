import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { CollectionToolbar } from "@/components/sections/collection-toolbar";
import { ProductCard } from "@/components/product/product-card";
import { Container } from "@/components/ui/container";
import { getAllCollections, getCollectionBySlug, getProductsForCollection, sortProducts } from "@/lib/store";
import type { ProductSort } from "@/types/store";

type CollectionPageProps = {
  params: Promise<{
    slug: string;
  }>;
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

export async function generateStaticParams() {
  return getAllCollections()
    .filter((collection) => collection.slug !== "all")
    .map((collection) => ({
      slug: collection.slug
    }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return {
      title: "Collection not found"
    };
  }

  return {
    title: collection.title,
    description: collection.description,
    openGraph: {
      title: collection.title,
      description: collection.description,
      images: [collection.image]
    }
  };
}

export default async function CollectionPage({ params, searchParams }: CollectionPageProps) {
  const { slug } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const activeSort = normalizeSort(resolvedSearchParams?.sort);
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const products = sortProducts(getProductsForCollection(slug), activeSort);

  return (
    <main className="pt-24 sm:pt-28">
      <section className="py-8 sm:py-10">
        <Container>
          <div className="grid gap-6 overflow-hidden rounded-[2rem] bg-[#f2ebe2] lg:grid-cols-[1fr_1fr]">
            <div className="relative min-h-[20rem]">
              <Image src={collection.image} alt={collection.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            <div className="flex items-center px-6 py-12 sm:px-10 lg:px-14">
              <div className="max-w-xl space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-muted)]">{collection.eyebrow}</p>
                <h1 className="font-display text-5xl tracking-[-0.05em] text-[var(--color-ink)] sm:text-6xl">{collection.title}</h1>
                <p className="text-sm leading-7 text-[var(--color-muted)] sm:text-base">{collection.description}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-10">
        <Container className="space-y-8">
          <CollectionToolbar activeCollectionSlug={slug} activeSort={activeSort} />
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
