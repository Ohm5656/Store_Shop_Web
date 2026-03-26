"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { cn } from "@/lib/utils";
import type { ProductSort } from "@/types/store";

const filters = [
  { label: "All", slug: "all", href: "/collections" },
  { label: "Dresses", slug: "dresses", href: "/collections/dresses" },
  { label: "Sets", slug: "sets", href: "/collections/sets" },
  { label: "Tops", slug: "tops", href: "/collections/tops" },
  { label: "Sale", slug: "sale", href: "/collections/sale" }
] as const;

type CollectionToolbarProps = {
  activeCollectionSlug: string;
  activeSort: ProductSort;
};

export function CollectionToolbar({ activeCollectionSlug, activeSort }: CollectionToolbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChange = (nextSort: ProductSort) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextSort === "featured") {
      params.delete("sort");
    } else {
      params.set("sort", nextSort);
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <div className="flex flex-col gap-4 rounded-[1.5rem] border border-black/5 bg-white/70 p-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Link
            key={filter.slug}
            href={activeSort === "featured" ? filter.href : `${filter.href}?sort=${activeSort}`}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition",
              activeCollectionSlug === filter.slug
                ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white"
                : "border-black/10 text-[var(--color-ink)] hover:border-black/25"
            )}
          >
            {filter.label}
          </Link>
        ))}
      </div>

      <label className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
        Sort
        <select
          value={activeSort}
          onChange={(event) => handleSortChange(event.target.value as ProductSort)}
          className="h-11 rounded-full border border-black/10 bg-transparent px-4 text-[var(--color-ink)] outline-none"
        >
          <option value="featured">Featured</option>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </label>
    </div>
  );
}
