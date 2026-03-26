"use client";

import Link from "next/link";
import { useEffect } from "react";

import { CartLineItem } from "@/components/cart/cart-line-item";
import { CartSummary } from "@/components/cart/cart-summary";
import { cn } from "@/lib/utils";
import type { CartState } from "@/types/commerce";

type CartDrawerProps = {
  cart: CartState;
  isOpen: boolean;
  isPending: boolean;
  onClose: () => void;
  onDecrease: (lineId: string, quantity: number) => void;
  onIncrease: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
};

export function CartDrawer({
  cart,
  isOpen,
  isPending,
  onClose,
  onDecrease,
  onIncrease,
  onRemove
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <div className={cn("fixed inset-0 z-[70] transition", isOpen ? "pointer-events-auto" : "pointer-events-none")}>
      <div
        className={cn("absolute inset-0 bg-black/35 transition-opacity duration-300", isOpen ? "opacity-100" : "opacity-0")}
        onClick={onClose}
      />

      <aside
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-[var(--color-paper)] shadow-[-24px_0_80px_rgba(0,0,0,0.16)] transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        aria-label="Cart drawer"
      >
        <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">Shopping bag</p>
            <h2 className="mt-1 font-display text-3xl tracking-[-0.04em] text-[var(--color-ink)]">{cart.totalQuantity} items</h2>
          </div>
          <button
            type="button"
            aria-label="Close cart"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[var(--color-ink)] transition duration-300 hover:-translate-y-0.5 hover:border-black/20"
          >
            <span className="text-lg">×</span>
          </button>
        </div>

        {cart.lines.length ? (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
              {cart.lines.map((line) => (
                <CartLineItem
                  key={line.id}
                  line={line}
                  disabled={isPending}
                  onDecrease={() => onDecrease(line.id, line.quantity)}
                  onIncrease={() => onIncrease(line.id, line.quantity)}
                  onRemove={() => onRemove(line.id)}
                />
              ))}
            </div>
            <div className="space-y-4 border-t border-black/5 px-6 py-6">
              <CartSummary cart={cart} compact />
              <Link
                href="/cart"
                onClick={onClose}
                className="inline-flex h-12 w-full items-center justify-center rounded-full border border-black/10 px-6 text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-ink)] transition duration-300 hover:-translate-y-0.5 hover:border-black/20"
              >
                View cart
              </Link>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-4xl tracking-[-0.04em] text-[var(--color-ink)]">Your bag is empty</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-[var(--color-muted)]">
              Add a piece from the current edit to begin your checkout.
            </p>
            <Link
              href="/collections"
              onClick={onClose}
              className="mt-6 inline-flex rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-black"
            >
              Shop the collection
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
