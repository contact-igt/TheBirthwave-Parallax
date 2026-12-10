"use client";

import { useEffect } from "react";
import { ensureScrollTriggerRegistered, gsap } from "@/motion/gsap-scroll";
import styles from "./vaginismus-page.module.css";

/** A quiet entrance for content as it reaches view, including long sections. */
export function VaginismusPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-vaginismus-page]");
    if (!page) return;
    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = page.querySelectorAll<HTMLElement>(
        `section:not(#vaginismus-hero) :is(h2, article, figure, ol > li, [data-vaginismus-image], [data-vaginismus-motion-card], .${styles.pillar}, .${styles.appointmentStep}, .${styles.relevanceItem}, .${styles.domain})`,
      );
      const tweens: gsap.core.Tween[] = [];
      targets.forEach((target) => {
        const rect = target.getBoundingClientRect();
        if (rect.bottom < 0) return;
        tweens.push(gsap.fromTo(target, { y: 20, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.72, ease: "power2.out",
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
