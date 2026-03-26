import Link from "next/link";

import { brand, navigation } from "@/data/mock-store";
import { Container } from "@/components/ui/container";

const footerLinks = [
  { label: "Shipping & Returns", href: "#" },
  { label: "Size Guide", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Privacy Policy", href: "#" }
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5 bg-[var(--color-ink)] text-[var(--color-paper)]">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.8fr_0.8fr]">
          <div className="space-y-6">
            <p className="font-display text-3xl uppercase tracking-[0.18em]">{brand.name}</p>
            <p className="max-w-md text-sm leading-7 text-white/72">
              Quiet luxury, clean silhouettes, and wardrobe-building pieces designed for modern women who prefer
              refinement over noise.
            </p>
            <div className="max-w-xl space-y-3" role="form" aria-label="Newsletter signup">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Email address"
                  aria-label="Email address"
                  className="h-14 flex-1 rounded-full border border-white/16 bg-white/9 px-5 text-sm text-white outline-none transition placeholder:text-white/42 focus:border-white/34 focus:bg-white/[0.12]"
                />
                <button
                  type="button"
                  className="h-14 rounded-full bg-[var(--color-accent)] px-8 text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-ink)] transition hover:bg-[var(--color-accent-strong)] sm:min-w-[9rem]"
                >
                  Join
                </button>
              </div>
              <p className="text-xs leading-6 text-white/46">
                Editorial notes, early access to new arrivals, and limited-run collection updates.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.22em] text-white/55">Shop</p>
            <div className="space-y-3">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className="block text-sm text-white/82 transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.22em] text-white/55">Support</p>
            <div className="space-y-3">
              {footerLinks.map((item) => (
                <Link key={item.label} href={item.href} className="block text-sm text-white/82 transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.18em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{new Date().getFullYear()} {brand.name}. Built for Vercel deployment.</p>
          <p>Concierge shipping. Easy returns. Limited-run edits.</p>
        </div>
      </Container>
    </footer>
  );
}
