"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

type PageTransitionProps = {
  children: ReactNode;
};

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <div className="route-stage-wrap">
      <div key={`veil-${pathname}`} aria-hidden="true" className="route-veil" />
      <div key={pathname} className="route-stage">
        {children}
      </div>
    </div>
  );
}
