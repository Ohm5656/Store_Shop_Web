import type { Metadata } from "next";

import { CartPageView } from "@/components/cart/cart-page-view";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your selected pieces and continue to checkout."
};

export default function CartPage() {
  return <CartPageView />;
}
