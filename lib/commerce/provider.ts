export function getCommerceProvider() {
  const configured = process.env.COMMERCE_PROVIDER;

  if (configured === "shopify" && process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN) {
    return "shopify" as const;
  }

  return "mock" as const;
}

export function getShopifyApiVersion() {
  return process.env.SHOPIFY_STOREFRONT_API_VERSION ?? "2025-01";
}
