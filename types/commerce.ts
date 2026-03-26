export type CommerceProvider = "mock" | "shopify";

export type CartLine = {
  id: string;
  merchandiseId: string;
  productSlug: string;
  productTitle: string;
  variantTitle: string;
  image: string;
  quantity: number;
  price: number;
  compareAtPrice?: number;
  selectedOptions: Array<{
    name: string;
    value: string;
  }>;
};

export type CartState = {
  id: string | null;
  provider: CommerceProvider;
  checkoutUrl: string | null;
  canCheckout: boolean;
  currencyCode: string;
  totalQuantity: number;
  subtotal: number;
  total: number;
  lines: CartLine[];
};

export type CartLineInput = {
  merchandiseId: string;
  quantity: number;
};
