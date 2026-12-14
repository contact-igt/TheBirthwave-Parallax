"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";
import styles from "./vaginismus-page.module.css";

/** A quiet entrance for content as it reaches view, including long sections. */
export function VaginismusPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-vaginismus-page]");
    if (!page) return;
    return observeDeferredScrollReveal({
      root: page,
      selector: `section:not(#vaginismus-hero) :is(h2, article, figure, ol > li, [data-vaginismus-image], [data-vaginismus-motion-card], .${styles.pillar}, .${styles.appointmentStep}, .${styles.relevanceItem}, .${styles.domain})`,
      fromY: 20,
      duration: 0.72,
      ease: "power2.out",
      startPct: 78,
    });
  }, []);

  return null;
}
