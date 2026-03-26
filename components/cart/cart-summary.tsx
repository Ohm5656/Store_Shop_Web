import { formatPrice } from "@/lib/utils";
import type { CartState } from "@/types/commerce";

type CartSummaryProps = {
  cart: CartState;
  compact?: boolean;
};

export function CartSummary({ cart, compact = false }: CartSummaryProps) {
  return (
    <div className={`rounded-[1.75rem] border border-black/5 bg-white/80 ${compact ? "p-5" : "p-6 sm:p-7"}`}>
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">Order summary</p>
        <div className="flex items-center justify-between text-sm text-[var(--color-muted)]">
          <span>Subtotal</span>
          <span className="text-[var(--color-ink)]">{formatPrice(cart.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-[var(--color-muted)]">
          <span>Shipping</span>
          <span className="text-[var(--color-ink)]">Calculated at checkout</span>
        </div>
      </div>

      <div className="mt-5 border-t border-black/6 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-sm uppercase tracking-[0.16em] text-[var(--color-muted)]">Total</span>
          <span className="text-lg font-medium text-[var(--color-ink)]">{formatPrice(cart.total)}</span>
        </div>
      </div>

      {cart.canCheckout && cart.checkoutUrl ? (
        <a
          href={cart.checkoutUrl}
          className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-[var(--color-ink)] px-6 text-sm font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black"
        >
          Proceed to checkout
        </a>
      ) : (
        <>
          <button
            type="button"
            disabled
            className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-[var(--color-ink)] px-6 text-sm font-medium uppercase tracking-[0.18em] text-white opacity-45"
          >
            Configure checkout
          </button>
          <p className="mt-3 text-xs leading-6 text-[var(--color-muted)]">
            Checkout becomes active when `COMMERCE_PROVIDER=shopify` and Storefront API credentials are configured.
          </p>
        </>
      )}
    </div>
  );
}
