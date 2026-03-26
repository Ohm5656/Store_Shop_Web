import { getVariantByMerchandiseId } from "@/lib/store";
import type { CartLine, CartState, CommerceProvider } from "@/types/commerce";

export const MOCK_CART_COOKIE = "aurelle_mock_cart";
export const SHOPIFY_CART_COOKIE = "aurelle_shopify_cart_id";

export function createEmptyCart(provider: CommerceProvider): CartState {
  return {
    id: null,
    provider,
    checkoutUrl: null,
    canCheckout: false,
    currencyCode: "USD",
    totalQuantity: 0,
    subtotal: 0,
    total: 0,
    lines: []
  };
}

export function calculateCartTotals(lines: CartLine[]) {
  const totalQuantity = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

  return {
    totalQuantity,
    subtotal,
    total: subtotal
  };
}

export function serializeMockCart(lines: Array<{ merchandiseId: string; quantity: number }>) {
  return JSON.stringify(lines);
}

export function parseMockCart(value?: string) {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value) as Array<{ merchandiseId: string; quantity: number }>;

    return parsed.filter((line) => typeof line.merchandiseId === "string" && typeof line.quantity === "number");
  } catch {
    return [];
  }
}

export function buildMockCartState(lines: Array<{ merchandiseId: string; quantity: number }>) {
  const resolvedLines = lines.flatMap((line) => {
      const match = getVariantByMerchandiseId(line.merchandiseId);

      if (!match) {
        return [];
      }

      const resolvedLine: CartLine = {
        id: match.variant.merchandiseId,
        merchandiseId: match.variant.merchandiseId,
        productSlug: match.product.slug,
        productTitle: match.product.title,
        variantTitle: match.variant.title,
        image: match.variant.image ?? match.product.images[0],
        quantity: line.quantity,
        price: match.variant.price,
        selectedOptions: match.variant.selectedOptions
      };

      if (match.variant.compareAtPrice) {
        resolvedLine.compareAtPrice = match.variant.compareAtPrice;
      }

      return [resolvedLine];
    });

  const totals = calculateCartTotals(resolvedLines);

  return {
    ...createEmptyCart("mock"),
    lines: resolvedLines,
    ...totals
  };
}
