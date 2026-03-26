"use client";

import Link from "next/link";

import { CartLineItem } from "@/components/cart/cart-line-item";
import { CartSummary } from "@/components/cart/cart-summary";
import { Container } from "@/components/ui/container";
import { useCart } from "@/components/providers/cart-provider";

export function CartPageView() {
  const { cart, isPending, updateItem, removeItem } = useCart();

  return (
    <main className="pt-24 sm:pt-28">
      <Container className="py-8 sm:py-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--color-muted)]">Your cart</p>
          <h1 className="font-display text-5xl tracking-[-0.05em] text-[var(--color-ink)] sm:text-6xl">A quieter path to checkout.</h1>
          <p className="text-sm leading-7 text-[var(--color-muted)] sm:text-base">
            Review quantities, edit your bag, and continue to a backend-supported checkout when Shopify is configured.
          </p>
        </div>

        {cart.lines.length ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              {cart.lines.map((line) => (
                <CartLineItem
                  key={line.id}
                  line={line}
                  disabled={isPending}
                  onDecrease={() => updateItem(line.id, Math.max(0, line.quantity - 1))}
                  onIncrease={() => updateItem(line.id, line.quantity + 1)}
                  onRemove={() => removeItem(line.id)}
                />
              ))}
            </div>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <CartSummary cart={cart} />
            </div>
          </div>
        ) : (
          <div className="mt-12 rounded-[2rem] border border-black/5 bg-white/70 p-8 text-center">
            <p className="font-display text-4xl tracking-[-0.04em] text-[var(--color-ink)]">Your edit is still empty</p>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">Start with dresses, sets, or new arrivals curated for the current storefront demo.</p>
            <Link
              href="/collections"
              className="mt-6 inline-flex rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white"
            >
              Continue shopping
            </Link>
          </div>
        )}
      </Container>
    </main>
  );
}
