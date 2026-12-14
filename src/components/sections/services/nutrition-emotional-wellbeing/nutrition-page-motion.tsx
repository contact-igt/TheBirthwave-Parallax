"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";
import styles from "./nutrition-page.module.css";

export function NutritionPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-nutrition-page]");
    if (!page) return;
    return observeDeferredScrollReveal({
      root: page,
      selector: `section:not(#nutrition-hero) :is(h2, article, figure, ol > li, [data-nutrition-image], .${styles.stageCard}, .${styles.careCard}, .${styles.emotionalCard})`,
      fromY: 22,
      duration: 0.76,
      ease: "power2.out",
      startPct: 78,
    });
  }, []);
  return null;
}
