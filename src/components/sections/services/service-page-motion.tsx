"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";

export function ServicePageMotion({ page, hero }: { page: string; hero: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`[data-service-motion="${page}"]`);
    if (!root) return;
    return observeDeferredScrollReveal({
      root,
      selector: `section:not(#${hero}) :is(h2, article, figure, ol > li, [data-service-motion-image], [data-service-motion-card])`,
      fromY: 20,
      duration: 0.75,
      ease: "power2.out",
      startPct: 78,
    });
  }, [page, hero]);
  return null;
}
