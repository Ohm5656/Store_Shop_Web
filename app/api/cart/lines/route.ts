import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { getCommerceProvider } from "@/lib/commerce/provider";
import { removeMockCartLine, updateMockCartLine } from "@/lib/commerce/mock";
import { MOCK_CART_COOKIE, SHOPIFY_CART_COOKIE } from "@/lib/commerce/shared";
import { removeShopifyCartLine, updateShopifyCartLine } from "@/lib/commerce/shopify";

export async function PATCH(request: Request) {
  const provider = getCommerceProvider();
  const cookieStore = await cookies();
  const body = (await request.json()) as { lineId?: string; quantity?: number };

  if (!body.lineId || typeof body.quantity !== "number") {
    return NextResponse.json({ error: "A lineId and quantity are required." }, { status: 400 });
  }

  if (provider === "mock") {
    const result = updateMockCartLine(cookieStore.get(MOCK_CART_COOKIE)?.value, body.lineId, body.quantity);
    const response = NextResponse.json({ cart: result.cart });
    response.cookies.set(MOCK_CART_COOKIE, result.cookieValue, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30
    });

    return response;
  }

  const cartId = cookieStore.get(SHOPIFY_CART_COOKIE)?.value;

  if (!cartId) {
    return NextResponse.json({ error: "No Shopify cart exists yet." }, { status: 400 });
  }

  try {
    const cart =
      body.quantity <= 0
        ? await removeShopifyCartLine(cartId, body.lineId)
        : await updateShopifyCartLine(cartId, body.lineId, body.quantity);

    return NextResponse.json({ cart });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to update cart line."
      },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  const provider = getCommerceProvider();
  const cookieStore = await cookies();
  const body = (await request.json()) as { lineId?: string };

  if (!body.lineId) {
    return NextResponse.json({ error: "A lineId is required." }, { status: 400 });
  }

  if (provider === "mock") {
    const result = removeMockCartLine(cookieStore.get(MOCK_CART_COOKIE)?.value, body.lineId);
    const response = NextResponse.json({ cart: result.cart });
    response.cookies.set(MOCK_CART_COOKIE, result.cookieValue, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30
    });

    return response;
  }

  const cartId = cookieStore.get(SHOPIFY_CART_COOKIE)?.value;

  if (!cartId) {
    return NextResponse.json({ error: "No Shopify cart exists yet." }, { status: 400 });
  }

  try {
    const cart = await removeShopifyCartLine(cartId, body.lineId);

    return NextResponse.json({ cart });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to remove cart line."
      },
      { status: 400 }
    );
  }
}
