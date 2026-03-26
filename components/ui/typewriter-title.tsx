"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type TypewriterTitleProps = {
  text: string;
  className?: string;
  threshold?: number;
};

export function TypewriterTitle({ text, className, threshold = 0.3 }: TypewriterTitleProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [isStarted, setIsStarted] = useState(false);
  const words = text.split(" ");
  let delayIndex = 0;

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsStarted(true);
          observer.disconnect();
        }
      },
      {
        threshold
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold]);

  return (
    <span ref={ref} aria-label={text} className={cn("typewriter-root", isStarted && "typewriter-ready", className)}>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span
            key={`${word}-${wordIndex}`}
            className="typewriter-word"
            style={wordIndex < words.length - 1 ? { marginRight: "0.26em" } : undefined}
          >
            {Array.from(word).map((character, characterIndex) => {
              const currentDelay = delayIndex * 38;
              delayIndex += 1;

              return (
                <span
                  key={`${character}-${wordIndex}-${characterIndex}`}
                  className="typewriter-char"
                  style={{ animationDelay: `${currentDelay}ms` }}
                >
                  {character}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );
}
