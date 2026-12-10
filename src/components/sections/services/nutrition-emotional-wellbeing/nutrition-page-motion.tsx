"use client";

import { useEffect } from "react";
import { ensureScrollTriggerRegistered, gsap } from "@/motion/gsap-scroll";
import styles from "./nutrition-page.module.css";

export function NutritionPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-nutrition-page]");
    if (!page) return;
    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = page.querySelectorAll<HTMLElement>(
        `section:not(#nutrition-hero) :is(h2, article, figure, ol > li, [data-nutrition-image], .${styles.stageCard}, .${styles.careCard}, .${styles.emotionalCard})`,
      );
      const tweens: gsap.core.Tween[] = [];
      targets.forEach((target) => {
        if (target.getBoundingClientRect().bottom < 0) return;
        tweens.push(gsap.fromTo(target, { y: 22, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.76, ease: "power2.out",
          scrollTrigger: { trigger: target, start: "top 78%", once: true },
        }));
      });
      return () => {
        tweens.forEach((tween) => tween.kill());
        gsap.set(targets, { clearProps: "transform,opacity,visibility" });
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
