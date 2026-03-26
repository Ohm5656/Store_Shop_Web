import Link from "next/link";

import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center pt-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-muted)]">404</p>
          <h1 className="mt-4 font-display text-5xl tracking-[-0.05em] text-[var(--color-ink)] sm:text-6xl">
            The page you requested is no longer in the current edit.
          </h1>
          <p className="mt-5 text-base leading-7 text-[var(--color-muted)]">
            Use the collection links below to keep browsing the storefront demo.
          </p>
          <Link
            href="/collections"
            className="mt-8 inline-flex rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white"
          >
            Continue shopping
          </Link>
        </div>
      </Container>
    </main>
  );
}
