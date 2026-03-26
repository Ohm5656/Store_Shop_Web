import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Collection } from "@/types/store";

type CollectionShowcaseProps = {
  collections: Collection[];
};

export function CollectionShowcase({ collections }: CollectionShowcaseProps) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-8">
          <Reveal>
            <SectionHeading
              eyebrow="Collection showcase"
              title="Shop by the mood of the edit"
              description="A cleaner replacement for the theme's collection links and editorial grid patterns, tuned for premium browsing rather than marketplace density."
            />
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-3">
            {collections.map((collection, index) => (
              <Reveal key={collection.slug} delay={index * 90}>
                <Link
                  href={`/collections/${collection.slug}`}
                  className="group relative block min-h-[22rem] overflow-hidden rounded-[2rem] bg-[var(--color-surface)] shadow-[0_12px_40px_rgba(20,16,12,0.04)] transition duration-500 hover:-translate-y-1"
                >
                  <Image
                    src={collection.image}
                    alt={collection.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,13,11,0.1),rgba(15,13,11,0.55))]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/70">{collection.eyebrow}</p>
                    <h3 className="mt-2 font-display text-4xl tracking-[-0.04em] text-white">{collection.title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-white/76">{collection.description}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
