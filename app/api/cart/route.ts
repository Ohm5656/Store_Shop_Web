import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { getCommerceProvider } from "@/lib/commerce/provider";
import { addMockCartLine, getMockCart } from "@/lib/commerce/mock";
import { createEmptyCart, MOCK_CART_COOKIE, SHOPIFY_CART_COOKIE } from "@/lib/commerce/shared";
import { addShopifyCartLine, createShopifyCart, getShopifyCart } from "@/lib/commerce/shopify";

export async function GET() {
  const provider = getCommerceProvider();
  const cookieStore = await cookies();

  if (provider === "mock") {
    return NextResponse.json({
      cart: getMockCart(cookieStore.get(MOCK_CART_COOKIE)?.value)
    });
  }

  const cartId = cookieStore.get(SHOPIFY_CART_COOKIE)?.value;

  if (!cartId) {
    return NextResponse.json({
      cart: createEmptyCart("shopify")
    });
  }

  try {
    const cart = await getShopifyCart(cartId);

    if (!cart) {
      const response = NextResponse.json({
        cart: createEmptyCart("shopify")
      });
      response.cookies.delete(SHOPIFY_CART_COOKIE);

      return response;
    }

    return NextResponse.json({ cart });
  } catch {
    const response = NextResponse.json({
      cart: createEmptyCart("shopify")
    });
    response.cookies.delete(SHOPIFY_CART_COOKIE);

    return response;
  }
}

export async function POST(request: Request) {
  const provider = getCommerceProvider();
  const cookieStore = await cookies();
  const body = (await request.json()) as { merchandiseId?: string; quantity?: number };

  if (!body.merchandiseId) {
    return NextResponse.json({ error: "A merchandiseId is required." }, { status: 400 });
  }

  const quantity = Math.max(1, body.quantity ?? 1);

  if (provider === "mock") {
    const result = addMockCartLine(cookieStore.get(MOCK_CART_COOKIE)?.value, {
      merchandiseId: body.merchandiseId,
      quantity
    });
    const response = NextResponse.json({ cart: result.cart });
    response.cookies.set(MOCK_CART_COOKIE, result.cookieValue, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30
    });

    return response;
  }

  try {
    const cartId = cookieStore.get(SHOPIFY_CART_COOKIE)?.value;
    const cart = cartId
      ? await addShopifyCartLine(cartId, { merchandiseId: body.merchandiseId, quantity })
      : await createShopifyCart({ merchandiseId: body.merchandiseId, quantity });

    const response = NextResponse.json({ cart });
    if (cart.id) {
      response.cookies.set(SHOPIFY_CART_COOKIE, cart.id, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 14
      });
    }

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to add item to cart."
      },
      { status: 400 }
    );
  }
}
