"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { useCart } from "@/components/providers/cart-provider";
import { SearchOverlay } from "@/components/search/search-overlay";
import { brand, navigation } from "@/data/mock-store";
import { cn } from "@/lib/utils";

const iconClassName = "h-5 w-5";

export function Header() {
  const pathname = usePathname();
  const { cart, openDrawer } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isHome = pathname === "/";
  const isTransparent = isHome && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeTimer = window.setTimeout(() => {
      setIsMenuOpen(false);
      setIsSearchOpen(false);
    }, 0);

    return () => window.clearTimeout(closeTimer);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          isTransparent
            ? "bg-transparent text-white"
            : "border-b border-black/5 bg-[rgba(252,248,243,0.92)] text-[var(--color-ink)] shadow-[0_10px_28px_rgba(20,16,12,0.05)] backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/15"
              aria-label="Open menu"
              onClick={() => setIsMenuOpen(true)}
            >
              <MenuIcon className={iconClassName} />
            </button>
          </div>

          <Link href="/" className="font-display text-2xl tracking-[0.2em] uppercase">
            {brand.name}
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm tracking-[0.18em] uppercase transition duration-300 hover:-translate-y-0.5 hover:opacity-70"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/collections"
              className="hidden text-xs font-medium uppercase tracking-[0.22em] opacity-80 transition duration-300 hover:-translate-y-0.5 hover:opacity-100 sm:inline-flex"
            >
              Shop
            </Link>
            <button
              type="button"
              aria-label="Search products"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/15 transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
              onClick={() => setIsSearchOpen(true)}
            >
              <SearchIcon className={iconClassName} />
            </button>
            <button
              type="button"
              aria-label="View cart"
              onClick={openDrawer}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/15 transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
            >
              <BagIcon className={iconClassName} />
              {cart.totalQuantity ? (
                <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-ink)] px-1 text-[0.62rem] font-semibold text-white">
                  {cart.totalQuantity}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/40 transition duration-300 lg:hidden",
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div
          className={cn(
            "ml-auto flex h-full w-[86%] max-w-sm flex-col bg-[var(--color-paper)] px-6 py-6 text-[var(--color-ink)] shadow-[-20px_0_60px_rgba(0,0,0,0.2)] transition-transform duration-300",
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl uppercase tracking-[0.18em]">{brand.name}</p>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10"
              aria-label="Close menu"
              onClick={() => setIsMenuOpen(false)}
            >
              <CloseIcon className={iconClassName} />
            </button>
          </div>

          <div className="mt-12 flex flex-1 flex-col gap-6">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="font-display text-3xl tracking-[-0.04em] text-[var(--color-ink)]"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                setIsSearchOpen(true);
              }}
              className="flex items-center gap-3 text-left font-display text-3xl tracking-[-0.04em] text-[var(--color-ink)]"
            >
              <SearchIcon className="h-5 w-5" />
              Search
            </button>
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="font-display text-3xl tracking-[-0.04em] text-[var(--color-ink)]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="space-y-3 border-t border-black/10 pt-6 text-sm text-[var(--color-muted)]">
            <p>{brand.tagline}.</p>
            <p>Support: concierge@aurelle.com</p>
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                openDrawer();
              }}
              className="pt-2 text-left text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-ink)]"
            >
              View bag ({cart.totalQuantity})
            </button>
          </div>
        </div>
      </div>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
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

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="m21 21-4.35-4.35M10.75 18a7.25 7.25 0 1 1 0-14.5 7.25 7.25 0 0 1 0 14.5Z" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M6.5 8.5h11l1 11h-13l1-11ZM9 9V7a3 3 0 1 1 6 0v2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
