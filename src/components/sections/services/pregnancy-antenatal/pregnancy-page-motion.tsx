"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";

/** Individual reveals for content below the shared animated hero. */
export function PregnancyPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-pregnancy-page]");
    if (!page) return;
    return observeDeferredScrollReveal({
      root: page,
      selector: "section:not(#pregnancy-hero) :is(h2, article, figure, ol > li, [data-pregnancy-motion-card], [data-pregnancy-image])",
      fromY: 20,
      duration: 0.72,
      ease: "power2.out",
      startPct: 78,
    });
  }, []);
  return null;
}
