"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ProductCard } from "@/components/product/product-card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/store";

type ProductRailProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  products: Product[];
  cta?: {
    label: string;
    href: string;
  };
};

export function ProductRail({ eyebrow, title, description, products, cta }: ProductRailProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStateRef = useRef<{ startX: number; scrollLeft: number; active: boolean }>({
    startX: 0,
    scrollLeft: 0,
    active: false
  });
  const [isPaused, setIsPaused] = useState(false);

  const clearResumeTimeout = () => {
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
  };

  const scheduleResume = () => {
    clearResumeTimeout();
    resumeTimeoutRef.current = setTimeout(() => setIsPaused(false), 4200);
  };

  const getScrollStep = () => {
    const viewport = viewportRef.current;
    const firstCard = viewport?.firstElementChild as HTMLElement | null;

    if (!viewport || !firstCard) {
      return 320;
    }

    const gap = 20;
    return firstCard.offsetWidth + gap;
  };

  const scrollByStep = (direction: 1 | -1) => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    viewport.scrollBy({
      left: getScrollStep() * direction,
      behavior: "smooth"
    });
  };

  useEffect(() => {
    if (products.length < 2 || isPaused) {
      return;
    }

    const interval = setInterval(() => {
      const viewport = viewportRef.current;

      if (!viewport) {
        return;
      }

      const maxScrollLeft = viewport.scrollWidth - viewport.clientWidth;
      const next = viewport.scrollLeft + getScrollStep();

      viewport.scrollTo({
        left: next >= maxScrollLeft - 8 ? 0 : next,
        behavior: "smooth"
      });
    }, 4600);

    return () => clearInterval(interval);
  }, [isPaused, products.length]);

  useEffect(() => {
    return () => clearResumeTimeout();
  }, []);

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={eyebrow} title={title} description={description} />
            <div className="flex items-center gap-3">
              {cta ? (
                <Link
                  href={cta.href}
                  className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-ink)] transition hover:opacity-70"
                >
                  {cta.label}
                </Link>
              ) : null}
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  aria-label="Scroll products left"
                  onClick={() => {
                    setIsPaused(true);
                    scrollByStep(-1);
                    scheduleResume();
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:border-black/25"
                >
                  <ArrowLeftIcon />
                </button>
                <button
                  type="button"
                  aria-label="Scroll products right"
                  onClick={() => {
                    setIsPaused(true);
                    scrollByStep(1);
                    scheduleResume();
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:border-black/25"
                >
                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      <div className="mt-8 overflow-hidden">
        <Container>
          <Reveal>
            <div
              ref={viewportRef}
              className={cn(
                "hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 pr-5 touch-pan-y cursor-grab active:cursor-grabbing"
              )}
              onMouseEnter={() => {
                setIsPaused(true);
                clearResumeTimeout();
              }}
              onMouseLeave={scheduleResume}
              onTouchStart={() => {
                setIsPaused(true);
                clearResumeTimeout();
              }}
              onTouchEnd={scheduleResume}
              onWheel={() => {
                setIsPaused(true);
                scheduleResume();
              }}
              onPointerDown={(event) => {
                const viewport = viewportRef.current;

                if (!viewport) {
                  return;
                }

                dragStateRef.current = {
                  startX: event.clientX,
                  scrollLeft: viewport.scrollLeft,
                  active: true
                };
                setIsPaused(true);
                clearResumeTimeout();
              }}
              onPointerMove={(event) => {
                const viewport = viewportRef.current;
                const dragState = dragStateRef.current;

                if (!viewport || !dragState.active) {
                  return;
                }

                const delta = event.clientX - dragState.startX;
                viewport.scrollLeft = dragState.scrollLeft - delta;
              }}
              onPointerUp={() => {
                dragStateRef.current.active = false;
                scheduleResume();
              }}
              onPointerCancel={() => {
                dragStateRef.current.active = false;
                scheduleResume();
              }}
            >
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  animateInDelay={index * 90}
                  className="w-[15.5rem] shrink-0 snap-start sm:w-[17.5rem]"
                />
              ))}
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
      <path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
      <path d="M5 12h14M13 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
