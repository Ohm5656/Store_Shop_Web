import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/types/store";
import { formatPrice } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  className?: string;
  animateInDelay?: number;
};

export function ProductCard({ product, className, animateInDelay }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group block ${animateInDelay !== undefined ? "soft-enter-card" : ""} ${className ?? ""}`}
      style={animateInDelay !== undefined ? { animationDelay: `${animateInDelay}ms` } : undefined}
    >
      <article className="space-y-2.5 sm:space-y-4">
        <div className="rounded-[1rem] bg-[rgba(255,253,250,0.96)] p-2.5 shadow-[0_14px_35px_rgba(20,16,12,0.028)] transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_38px_rgba(20,16,12,0.055)] sm:rounded-[1.25rem] sm:p-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[0.8rem] bg-[#f1ebe3] sm:rounded-[0.9rem]">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover object-top transition duration-500 group-hover:scale-[1.015]"
              sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
            />
          </div>
        </div>
        <div className="space-y-1.5 sm:space-y-2.5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-[1.18rem] leading-[1.02] tracking-[-0.04em] text-[var(--color-ink)] sm:text-[1.55rem]">
                {product.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-[0.82rem] leading-5 text-[var(--color-muted)] sm:text-sm sm:leading-6">
                {product.subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.14em] text-[var(--color-ink)] sm:gap-3 sm:text-sm sm:tracking-[0.16em]">
            <span>{formatPrice(product.price)}</span>
            {product.compareAtPrice ? (
              <span className="text-[var(--color-muted)] line-through">{formatPrice(product.compareAtPrice)}</span>
            ) : null}
          </div>
        </div>
      </article>
    </Link>
  );
}
