"use client";

import Image from "next/image";
import Link from "next/link";

import { formatPrice } from "@/lib/utils";
import type { CartLine } from "@/types/commerce";

type CartLineItemProps = {
  line: CartLine;
  disabled?: boolean;
  onDecrease: () => void;
  onIncrease: () => void;
  onRemove: () => void;
};

export function CartLineItem({ line, disabled = false, onDecrease, onIncrease, onRemove }: CartLineItemProps) {
  return (
    <article className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 rounded-[1.5rem] border border-black/5 bg-white/80 p-4">
      <Link href={`/products/${line.productSlug}`} className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem] bg-[var(--color-surface)]">
        <Image src={line.image} alt={line.productTitle} fill className="object-cover" sizes="140px" />
      </Link>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="space-y-1">
          <Link href={`/products/${line.productSlug}`} className="font-display text-2xl tracking-[-0.04em] text-[var(--color-ink)]">
            {line.productTitle}
          </Link>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">{line.variantTitle}</p>
          <p className="text-sm uppercase tracking-[0.16em] text-[var(--color-ink)]">{formatPrice(line.price)}</p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center rounded-full border border-black/10">
            <button
              type="button"
              aria-label={`Decrease quantity for ${line.productTitle}`}
              disabled={disabled}
              onClick={onDecrease}
              className="inline-flex h-10 w-10 items-center justify-center text-lg text-[var(--color-ink)] disabled:opacity-40"
            >
              -
            </button>
            <span className="min-w-10 text-center text-sm text-[var(--color-ink)]">{line.quantity}</span>
            <button
              type="button"
              aria-label={`Increase quantity for ${line.productTitle}`}
              disabled={disabled}
              onClick={onIncrease}
              className="inline-flex h-10 w-10 items-center justify-center text-lg text-[var(--color-ink)] disabled:opacity-40"
            >
              +
            </button>
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={onRemove}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)] transition hover:text-[var(--color-ink)] disabled:opacity-40"
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
