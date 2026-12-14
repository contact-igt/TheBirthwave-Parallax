"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";

/** Page-level reveals leave content readable until the animation is ready. */
export function FertilityPageMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-fertility-page]");
    if (!root) return;
    return observeDeferredScrollReveal({
      root,
      selector: ":scope > section:not(#fertility-hero) :is(h2, .eyebrow), #fertility-clinician .grid > :is(div, figure), #fertility-options > div > .grid > div, #fertility-faq figure, #fertility-related-care li, #fertility-enquiry form",
      fromY: 20,
      duration: 0.7,
      ease: "power2.out",
      startPct: 72,
    });
  }, []);

  return null;
}
