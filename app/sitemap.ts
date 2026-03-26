import type { MetadataRoute } from "next";

import { getAllCollections, getAllProducts } from "@/lib/store";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aurelle-storefront.vercel.app";

  const collectionRoutes = getAllCollections()
    .filter((collection) => collection.slug !== "all")
    .map((collection) => ({
      url: `${baseUrl}/collections/${collection.slug}`,
      lastModified: new Date()
    }));

  const productRoutes = getAllProducts().map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date()
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date()
    },
    {
      url: `${baseUrl}/collections`,
      lastModified: new Date()
    },
    ...collectionRoutes,
    ...productRoutes
  ];
}
