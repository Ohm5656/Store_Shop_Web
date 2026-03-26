"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { getAllProducts } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/store";

const RECENTLY_VIEWED_KEY = "aurelle_recently_viewed";
const allProducts = getAllProducts();

function readRecentlyViewedProducts() {
  if (typeof window === "undefined") {
    return [];
  }

  const storedSlugs = window.localStorage.getItem(RECENTLY_VIEWED_KEY);

  if (!storedSlugs) {
    return [];
  }

  try {
    const parsed = JSON.parse(storedSlugs) as string[];

    return parsed
      .map((slug) => allProducts.find((product) => product.slug === slug))
      .filter((product): product is Product => Boolean(product));
  } catch {
    return [];
  }
}

type SearchOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>(() => readRecentlyViewedProducts());

  const trimmedQuery = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) {
      return [];
    }

    return allProducts
      .filter((product) => {
        const searchableText = [
          product.title,
          product.subtitle,
          product.description,
          product.material,
          ...product.details,
          ...product.collections
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(trimmedQuery);
      })
      .slice(0, 8);
  }, [trimmedQuery]);

  const defaultProducts = useMemo(() => {
    if (recentlyViewed.length > 0) {
      return recentlyViewed.slice(0, 4);
    }

    return allProducts.filter((product) => product.isBestSeller || product.isNew).slice(0, 4);
  }, [recentlyViewed]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const timer = window.setTimeout(() => inputRef.current?.focus(), 140);
    const syncTimer = window.setTimeout(() => setRecentlyViewed(readRecentlyViewedProducts()), 0);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(syncTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const hasQuery = trimmedQuery.length > 0;
  const sectionTitle = hasQuery ? `Products (${searchResults.length})` : recentlyViewed.length > 0 ? "Recently viewed" : "Curated picks";
  const sectionProducts = hasQuery ? searchResults : defaultProducts;

  return (
    <div className="fixed inset-0 z-[90] px-4 py-20 sm:px-6" aria-modal="true" role="dialog">
      <button type="button" aria-label="Close search" className="search-backdrop" onClick={onClose} />

      <div className="search-panel relative mx-auto max-h-[calc(100vh-8rem)] w-full max-w-4xl overflow-hidden rounded-[2rem] border border-black/8 bg-[rgba(255,253,250,0.97)] shadow-[0_30px_90px_rgba(20,16,12,0.2)] backdrop-blur-xl">
        <div className="flex items-center gap-3 border-b border-black/7 px-5 py-4 sm:px-6">
          <SearchIcon className="h-5 w-5 text-[var(--color-muted)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            className="h-11 flex-1 bg-transparent text-lg text-[var(--color-ink)] outline-none placeholder:text-[var(--color-muted)]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="hidden text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)] sm:inline-flex"
            >
              Clear
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/8 text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:border-black/20"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[calc(100vh-13rem)] overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-lg font-medium text-[var(--color-ink)]">{sectionTitle}</h2>
            {!hasQuery && recentlyViewed.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  window.localStorage.removeItem(RECENTLY_VIEWED_KEY);
                  setRecentlyViewed([]);
                }}
                className="text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
              >
                Clear
              </button>
            ) : null}
          </div>

          {sectionProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {sectionProducts.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="search-card group"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-[#f2ece4]">
                    <Image
                      src={product.images[0]}
                      alt={product.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 22vw"
                    />
                  </div>
                  <div className="space-y-1 pt-2.5 sm:space-y-1.5 sm:pt-3">
                    <p className="font-display text-[1.08rem] leading-[1.02] tracking-[-0.04em] text-[var(--color-ink)] sm:text-[1.45rem]">
                      {product.title}
                    </p>
                    <p className="line-clamp-2 text-[0.8rem] leading-5 text-[var(--color-muted)] sm:text-sm sm:leading-6">
                      {product.subtitle}
                    </p>
                    <p className="pt-0.5 text-[0.72rem] uppercase tracking-[0.14em] text-[var(--color-ink)] sm:pt-1 sm:text-sm">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-[1.5rem] bg-[var(--color-surface)] px-5 py-10 text-center">
              <p className="font-display text-3xl tracking-[-0.04em] text-[var(--color-ink)]">No products found</p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                Try searching for dresses, sets, tops, or one of the product names in the collection.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="m21 21-4.35-4.35M10.75 18a7.25 7.25 0 1 1 0-14.5 7.25 7.25 0 0 1 0 14.5Z" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}
