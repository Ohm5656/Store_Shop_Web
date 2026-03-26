import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

type SplitFeatureProps = {
  image: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  imageLeft?: boolean;
};

export function SplitFeature({
  image,
  eyebrow,
  title,
  description,
  href,
  imageLeft = true
}: SplitFeatureProps) {
  return (
    <section className="py-5">
      <Container>
        <Reveal className="grid overflow-hidden rounded-[2rem] bg-[#efe8de] lg:grid-cols-2">
          <div className={imageLeft ? "order-1" : "order-1 lg:order-2"}>
            <div className="group relative min-h-[26rem] overflow-hidden lg:min-h-[38rem]">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <div className={imageLeft ? "order-2" : "order-2 lg:order-1"}>
            <div className="flex h-full items-center px-6 py-12 sm:px-10 lg:px-14">
              <div className="max-w-xl space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-muted)]">{eyebrow}</p>
                <h2 className="font-display text-4xl tracking-[-0.04em] text-[var(--color-ink)] sm:text-5xl">{title}</h2>
                <p className="text-sm leading-7 text-[var(--color-muted)] sm:text-base">{description}</p>
                <Link
                  href={href}
                  className="inline-flex rounded-full border border-[var(--color-ink)] px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-[var(--color-ink)] hover:text-white"
                >
                  Shop now
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
