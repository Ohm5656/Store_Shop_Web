"use client";

import { useState } from "react";

import { useCart } from "@/components/providers/cart-provider";
import { findVariantByOptions } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import type { Product, SelectedOption } from "@/types/store";

type PurchasePanelProps = {
  product: Product;
};

export function PurchasePanel({ product }: PurchasePanelProps) {
  const { addItem, error, isPending } = useCart();
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    Object.fromEntries(product.options.map((option) => [option.name, option.values[0]]))
  );

  const selectedVariant = findVariantByOptions(
    product,
    Object.entries(selectedOptions).map(
      ([name, value]): SelectedOption => ({
        name,
        value
      })
    )
  );

  const handleAddToCart = async () => {
    await addItem({
      merchandiseId: selectedVariant.merchandiseId,
      quantity: 1
    });
  };

  return (
    <>
      <div className="space-y-8 rounded-[2rem] border border-black/5 bg-white/70 p-6 shadow-[0_20px_60px_rgba(20,16,12,0.05)] backdrop-blur-sm sm:p-8">
        <div className="soft-enter soft-enter-delay-1 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-muted)]">Product detail</p>
          <div className="space-y-2">
            <h1 className="font-display text-4xl tracking-[-0.05em] text-[var(--color-ink)] sm:text-5xl">{product.title}</h1>
            <p className="text-base leading-7 text-[var(--color-muted)]">{product.description}</p>
          </div>
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-[var(--color-ink)]">
            <span>{formatPrice(selectedVariant.price)}</span>
            {selectedVariant.compareAtPrice ? (
              <span className="text-[var(--color-muted)] line-through">{formatPrice(selectedVariant.compareAtPrice)}</span>
            ) : null}
          </div>
        </div>

        <div className="soft-enter soft-enter-delay-2 space-y-6">
          {product.options.map((option) => (
            <fieldset key={option.name} className="space-y-3">
              <legend className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">{option.name}</legend>
              <div className="flex flex-wrap gap-2">
                {option.values.map((value) => {
                  const isSelected = selectedOptions[option.name] === value;

                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() =>
                        setSelectedOptions((current) => ({
                          ...current,
                          [option.name]: value
                        }))
                      }
                      className={`rounded-full border px-4 py-2.5 text-sm transition ${
                        isSelected
                          ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white"
                          : "border-black/10 bg-transparent text-[var(--color-ink)] hover:border-black/30"
                      }`}
                    >
                      {value}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="soft-enter soft-enter-delay-3 space-y-4">
          <button
            type="button"
            disabled={isPending || !selectedVariant.availableForSale}
            onClick={() => void handleAddToCart()}
            className="inline-flex h-14 w-full items-center justify-center rounded-full bg-[var(--color-ink)] px-6 text-sm font-medium uppercase tracking-[0.2em] text-white transition hover:bg-black disabled:opacity-50"
          >
            {isPending ? "Adding..." : "Add to cart"}
          </button>
          {error ? <p className="text-sm text-[#8a3d2d]">{error}</p> : null}
          <div className="grid gap-3 rounded-[1.5rem] bg-[var(--color-surface)] p-4 text-sm leading-7 text-[var(--color-muted)]">
            <p>Selected variant: {selectedVariant.title}</p>
            <p>Made in limited runs to preserve the edit and reduce overproduction.</p>
            <p>Free express shipping over $250 and returns within 14 days.</p>
            <p>{product.material}. {product.details.join(". ")}.</p>
          </div>
        </div>

        <div className="soft-enter soft-enter-delay-4 border-t border-black/6 pt-6 text-sm leading-7 text-[var(--color-muted)]">
          <p>{product.longDescription}</p>
        </div>
      </div>

      <div className="fixed inset-x-4 bottom-4 z-40 lg:hidden">
        <div className="rounded-[1.5rem] border border-black/8 bg-[rgba(255,253,250,0.94)] p-3 shadow-[0_18px_48px_rgba(20,16,12,0.12)] backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-display text-2xl tracking-[-0.04em] text-[var(--color-ink)]">{product.title}</p>
              <p className="truncate text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                {selectedVariant.title} • {formatPrice(selectedVariant.price)}
              </p>
            </div>
            <button
              type="button"
              disabled={isPending || !selectedVariant.availableForSale}
              onClick={() => void handleAddToCart()}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-ink)] px-5 text-xs font-medium uppercase tracking-[0.18em] text-white disabled:opacity-50"
            >
              {isPending ? "Adding..." : "Add"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
