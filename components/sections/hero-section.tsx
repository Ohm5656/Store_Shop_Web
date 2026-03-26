import Link from "next/link";
import Image from "next/image";

import { Container } from "@/components/ui/container";

type HeroSectionProps = {
  image: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
};

export function HeroSection({
  image,
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta
}: HeroSectionProps) {
  return (
    <section className="relative min-h-[88svh] overflow-hidden bg-[var(--color-ink)] text-white">
      <Image
        src={image}
        alt={title}
        fill
        priority
        className="hero-image-motion object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,13,11,0.25),rgba(15,13,11,0.68))]" />
      <Container className="relative flex min-h-[88svh] items-end pb-14 pt-32 sm:pb-20 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="hero-line hero-line-delay-1 text-xs font-semibold uppercase tracking-[0.34em] text-white/72">{eyebrow}</p>
          <h1 className="hero-line hero-line-delay-2 mt-5 font-display text-5xl leading-[0.95] tracking-[-0.05em] text-white sm:text-7xl lg:text-[5.8rem]">
            {title}
          </h1>
          <p className="hero-line hero-line-delay-3 mx-auto mt-5 max-w-2xl text-base leading-7 text-white/78 sm:text-lg">{description}</p>
          <div className="hero-line hero-line-delay-4 mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={primaryCta.href}
              className="inline-flex min-w-[12rem] items-center justify-center rounded-full bg-[var(--color-accent)] px-7 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-ink)] shadow-[0_12px_30px_rgba(221,207,191,0.18)] transition hover:-translate-y-0.5 hover:bg-[var(--color-accent-strong)]"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={secondaryCta.href}
              className="inline-flex min-w-[12rem] items-center justify-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
