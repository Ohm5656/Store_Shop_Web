import { buildMockCartState, parseMockCart, serializeMockCart } from "@/lib/commerce/shared";
import type { CartLineInput } from "@/types/commerce";

export function getMockCart(cookieValue?: string) {
  return buildMockCartState(parseMockCart(cookieValue));
}

export function addMockCartLine(cookieValue: string | undefined, input: CartLineInput) {
  const lines = parseMockCart(cookieValue);
  const existing = lines.find((line) => line.merchandiseId === input.merchandiseId);

  if (existing) {
    existing.quantity += input.quantity;
  } else {
    lines.push({ merchandiseId: input.merchandiseId, quantity: input.quantity });
  }

  return {
    cart: buildMockCartState(lines),
    cookieValue: serializeMockCart(lines)
  };
}

export function updateMockCartLine(cookieValue: string | undefined, lineId: string, quantity: number) {
  const lines = parseMockCart(cookieValue)
    .map((line) => (line.merchandiseId === lineId ? { ...line, quantity } : line))
    .filter((line) => line.quantity > 0);

  return {
    cart: buildMockCartState(lines),
    cookieValue: serializeMockCart(lines)
  };
}

export function removeMockCartLine(cookieValue: string | undefined, lineId: string) {
  const lines = parseMockCart(cookieValue).filter((line) => line.merchandiseId !== lineId);

  return {
    cart: buildMockCartState(lines),
    cookieValue: serializeMockCart(lines)
  };
}
