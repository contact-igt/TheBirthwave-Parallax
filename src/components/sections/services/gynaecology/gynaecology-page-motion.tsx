"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";

/** Reveal elements when they themselves reach the viewport, including long sections. */
export function GynaecologyPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-gynaecology-page]");
    if (!page) return;
    return observeDeferredScrollReveal({
      root: page,
      selector: "section:not(#gynaecology-hero) :is(h2, article, ol > li, .gynaecology-card, [data-gynaecology-image])",
      fromY: 24,
      duration: 0.8,
      ease: "power3.out",
      startPct: 78,
    });
  }, []);

  return null;
}
