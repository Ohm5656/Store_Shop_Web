import { shopifyFetch } from "@/lib/shopify/client";
import type { CartLineInput, CartState } from "@/types/commerce";

type ShopifyCartQueryData = {
  cart: ShopifyCart | null;
};

type ShopifyCartMutationData = {
  cartCreate?: {
    cart: ShopifyCart | null;
    userErrors: Array<{ message: string }>;
  };
  cartLinesAdd?: {
    cart: ShopifyCart | null;
    userErrors: Array<{ message: string }>;
  };
  cartLinesUpdate?: {
    cart: ShopifyCart | null;
    userErrors: Array<{ message: string }>;
  };
  cartLinesRemove?: {
    cart: ShopifyCart | null;
    userErrors: Array<{ message: string }>;
  };
};

type ShopifyCart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: {
      amount: string;
      currencyCode: string;
    };
    totalAmount: {
      amount: string;
      currencyCode: string;
    };
  };
  lines: {
    nodes: Array<{
      id: string;
      quantity: number;
      merchandise: {
        id: string;
        title: string;
        image?: {
          url: string;
          altText?: string | null;
        } | null;
        price: {
          amount: string;
        };
        compareAtPrice?: {
          amount: string;
        } | null;
        selectedOptions: Array<{
          name: string;
          value: string;
        }>;
        product: {
          title: string;
          handle: string;
        };
      };
    }>;
  };
};

const CART_FIELDS = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount {
      amount
      currencyCode
    }
    totalAmount {
      amount
      currencyCode
    }
  }
  lines(first: 50) {
    nodes {
      id
      quantity
      merchandise {
        ... on ProductVariant {
          id
          title
          image {
            url
            altText
          }
          price {
            amount
          }
          compareAtPrice {
            amount
          }
          selectedOptions {
            name
            value
          }
          product {
            title
            handle
          }
        }
      }
    }
  }
`;

function normalizeShopifyCart(cart: ShopifyCart): CartState {
  return {
    id: cart.id,
    provider: "shopify",
    checkoutUrl: cart.checkoutUrl,
    canCheckout: true,
    currencyCode: cart.cost.totalAmount.currencyCode,
    totalQuantity: cart.totalQuantity,
    subtotal: Number(cart.cost.subtotalAmount.amount),
    total: Number(cart.cost.totalAmount.amount),
    lines: cart.lines.nodes.map((line) => ({
      id: line.id,
      merchandiseId: line.merchandise.id,
      productSlug: line.merchandise.product.handle,
      productTitle: line.merchandise.product.title,
      variantTitle: line.merchandise.title,
      image: line.merchandise.image?.url ?? "",
      quantity: line.quantity,
      price: Number(line.merchandise.price.amount),
      compareAtPrice: line.merchandise.compareAtPrice ? Number(line.merchandise.compareAtPrice.amount) : undefined,
      selectedOptions: line.merchandise.selectedOptions
    }))
  };
}

function assertNoUserErrors(errors: Array<{ message: string }>) {
  if (errors.length) {
    throw new Error(errors.map((error) => error.message).join(", "));
  }
}

export async function getShopifyCart(cartId: string) {
  const data = await shopifyFetch<ShopifyCartQueryData>(
    `query GetCart($cartId: ID!) { cart(id: $cartId) { ${CART_FIELDS} } }`,
    { cartId }
  );

  return data.cart ? normalizeShopifyCart(data.cart) : null;
}

export async function createShopifyCart(input: CartLineInput) {
  const data = await shopifyFetch<ShopifyCartMutationData>(
    `mutation CreateCart($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) {
        cart { ${CART_FIELDS} }
        userErrors { message }
      }
    }`,
    {
      lines: [
        {
          merchandiseId: input.merchandiseId,
          quantity: input.quantity
        }
      ]
    }
  );

  const payload = data.cartCreate;

  if (!payload?.cart) {
    throw new Error("Unable to create Shopify cart.");
  }

  assertNoUserErrors(payload.userErrors);

  return normalizeShopifyCart(payload.cart);
}

export async function addShopifyCartLine(cartId: string, input: CartLineInput) {
  const data = await shopifyFetch<ShopifyCartMutationData>(
    `mutation AddCartLines($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { message }
      }
    }`,
    {
      cartId,
      lines: [
        {
          merchandiseId: input.merchandiseId,
          quantity: input.quantity
        }
      ]
    }
  );

  const payload = data.cartLinesAdd;

  if (!payload?.cart) {
    throw new Error("Unable to add line to Shopify cart.");
  }

  assertNoUserErrors(payload.userErrors);

  return normalizeShopifyCart(payload.cart);
}

export async function updateShopifyCartLine(cartId: string, lineId: string, quantity: number) {
  const data = await shopifyFetch<ShopifyCartMutationData>(
    `mutation UpdateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { message }
      }
    }`,
    {
      cartId,
      lines: [
        {
          id: lineId,
          quantity
        }
      ]
    }
  );

  const payload = data.cartLinesUpdate;

  if (!payload?.cart) {
    throw new Error("Unable to update Shopify cart line.");
  }

  assertNoUserErrors(payload.userErrors);

  return normalizeShopifyCart(payload.cart);
}

export async function removeShopifyCartLine(cartId: string, lineId: string) {
  const data = await shopifyFetch<ShopifyCartMutationData>(
    `mutation RemoveCartLines($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { ${CART_FIELDS} }
        userErrors { message }
      }
    }`,
    {
      cartId,
      lineIds: [lineId]
    }
  );

  const payload = data.cartLinesRemove;

  if (!payload?.cart) {
    throw new Error("Unable to remove Shopify cart line.");
  }

  assertNoUserErrors(payload.userErrors);

  return normalizeShopifyCart(payload.cart);
}
