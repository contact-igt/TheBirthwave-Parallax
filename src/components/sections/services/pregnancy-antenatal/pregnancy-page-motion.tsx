"use client";

import { useEffect } from "react";
import { ensureScrollTriggerRegistered, gsap } from "@/motion/gsap-scroll";

/** Individual reveals for content below the shared animated hero. */
export function PregnancyPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-pregnancy-page]");
    if (!page) return;
    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = page.querySelectorAll<HTMLElement>(
        "section:not(#pregnancy-hero) :is(h2, article, figure, ol > li, [data-pregnancy-motion-card], [data-pregnancy-image])",
      );
      const tweens: gsap.core.Tween[] = [];
      targets.forEach((target) => {
        if (target.getBoundingClientRect().bottom < 0) return;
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
