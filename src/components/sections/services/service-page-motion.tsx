"use client";

import { useEffect } from "react";
import { ensureScrollTriggerRegistered, gsap } from "@/motion/gsap-scroll";

export function ServicePageMotion({ page, hero }: { page: string; hero: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`[data-service-motion="${page}"]`);
    if (!root) return;
    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = root.querySelectorAll<HTMLElement>(
        `section:not(#${hero}) :is(h2, article, figure, ol > li, [data-service-motion-image], [data-service-motion-card])`,
      );
      const tweens: gsap.core.Tween[] = [];
      targets.forEach((target) => {
        if (target.getBoundingClientRect().bottom < 0) return;
        tweens.push(gsap.fromTo(target, { y: 20, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.75, ease: "power2.out",
          scrollTrigger: { trigger: target, start: "top 78%", once: true },
        }));
      });
      return () => {
        tweens.forEach((tween) => tween.kill());
        gsap.set(targets, { clearProps: "transform,opacity,visibility" });
      };
    });
    return () => mm.revert();
  }, [page, hero]);
  return null;
}
