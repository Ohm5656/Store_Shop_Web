import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-3", align === "center" && "mx-auto max-w-3xl text-center")}>
      {eyebrow ? (
        <p
          className={cn(
            "text-[0.7rem] font-semibold uppercase tracking-[0.28em]",
            invert ? "text-white/60" : "text-[var(--color-muted)]"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-[2.35rem] leading-[0.98] tracking-[-0.045em] sm:text-[3.2rem]",
          invert ? "text-white" : "text-[var(--color-ink)]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("max-w-2xl text-sm leading-7 sm:text-base", invert ? "text-white/72" : "text-[var(--color-muted)]")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
