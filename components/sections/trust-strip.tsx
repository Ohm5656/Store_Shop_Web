import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import type { TrustPoint } from "@/types/store";

type TrustStripProps = {
  items: TrustPoint[];
};

export function TrustStrip({ items }: TrustStripProps) {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <Reveal>
          <div className="grid gap-6 rounded-[2rem] border border-black/5 bg-white/60 p-6 shadow-[0_20px_60px_rgba(20,16,12,0.04)] backdrop-blur-sm sm:p-8 lg:grid-cols-3">
            {items.map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="h-full">
                <article className="h-full space-y-3 rounded-[1.5rem] bg-white/75 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(20,16,12,0.06)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">Why Aurelle</p>
                  <h3 className="font-display text-2xl tracking-[-0.04em] text-[var(--color-ink)]">{item.title}</h3>
                  <p className="text-sm leading-7 text-[var(--color-muted)]">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
