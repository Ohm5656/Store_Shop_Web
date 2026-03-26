"use client";

import { useRouter } from "next/navigation";

export function ProductExitButton() {
  const router = useRouter();

  const handleClose = () => {
    if (typeof window === "undefined") {
      router.push("/collections");
      return;
    }

    try {
      const referrer = document.referrer ? new URL(document.referrer) : null;

      if (referrer?.origin === window.location.origin) {
        router.back();
        return;
      }
    } catch {
      // Fall through to the storefront collections page.
    }

    router.push("/collections");
  };

  return (
    <button
      type="button"
      onClick={handleClose}
      aria-label="Close product page"
      className="inline-flex h-11 items-center gap-2 rounded-full border border-black/10 bg-[rgba(255,253,250,0.92)] px-4 text-sm font-medium uppercase tracking-[0.16em] text-[var(--color-ink)] shadow-[0_16px_40px_rgba(20,16,12,0.08)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-black/20 hover:bg-white"
    >
      <CloseIcon />
      <span>Close</span>
    </button>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}
