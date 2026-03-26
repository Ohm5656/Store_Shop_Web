import { collections, products } from "@/data/mock-store";
import type { Product, ProductSort, ProductVariant, SelectedOption } from "@/types/store";

export function getAllProducts() {
  return products;
}

export function getFeaturedProducts() {
  return products.filter((product) => product.collections.includes("featured"));
}

export function getNewArrivals() {
  return products.filter((product) => product.collections.includes("new-arrivals"));
}

export function getBestSellers() {
  return products.filter((product) => product.collections.includes("best-sellers"));
}

export function getAllCollections() {
  return collections;
}

export function getFeaturedCollections(limit = 3) {
  return collections.filter((collection) => collection.featured).slice(0, limit);
}

export function getCollectionBySlug(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function getProductsForCollection(slug: string) {
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return [];
  }

  return collection.productSlugs
    .map((productSlug) => products.find((product) => product.slug === productSlug))
    .filter((product): product is Product => product !== undefined);
}

export function sortProducts(items: Product[], sort: ProductSort) {
  const originalOrder = new Map(products.map((product, index) => [product.id, index]));
  const sorted = [...items];

  switch (sort) {
    case "newest":
      return sorted.sort((left, right) => {
        if (left.isNew !== right.isNew) {
          return left.isNew ? -1 : 1;
        }

        return (originalOrder.get(left.id) ?? 0) - (originalOrder.get(right.id) ?? 0);
      });
    case "price-asc":
      return sorted.sort((left, right) => left.price - right.price);
    case "price-desc":
      return sorted.sort((left, right) => right.price - left.price);
    case "featured":
    default:
      return sorted.sort(
        (left, right) => (originalOrder.get(left.id) ?? 0) - (originalOrder.get(right.id) ?? 0)
      );
  }
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(productSlug: string, limit = 4) {
  const product = getProductBySlug(productSlug);

  if (!product) {
    return [];
  }

  return products
    .filter(
      (candidate) =>
        candidate.slug !== product.slug &&
        candidate.collections.some((collection) => product.collections.includes(collection))
    )
    .slice(0, limit);
}

export function getVariantByMerchandiseId(merchandiseId: string) {
  for (const product of products) {
    const variant = product.variants.find((item) => item.merchandiseId === merchandiseId);

    if (variant) {
      return { product, variant };
    }
  }

  return null;
}

export function getDefaultVariant(product: Product) {
  return product.variants[0];
}

export function findVariantByOptions(product: Product, selectedOptions: SelectedOption[]) {
  const normalized = new Map(selectedOptions.map((option) => [option.name, option.value]));

  return (
    product.variants.find((variant) =>
      variant.selectedOptions.every((option) => normalized.get(option.name) === option.value)
    ) ?? product.variants[0]
  );
}

export function formatVariantTitle(variant: ProductVariant) {
  return variant.selectedOptions.map((option) => option.value).join(" / ");
}
