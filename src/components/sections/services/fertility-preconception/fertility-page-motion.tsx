"use client";

import { useEffect } from "react";
import { ensureScrollTriggerRegistered, gsap } from "@/motion/gsap-scroll";

/** Page-level reveals leave content readable until the animation is ready. */
export function FertilityPageMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-fertility-page]");
    if (!root) return;
    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = root.querySelectorAll<HTMLElement>(
        ":scope > section:not(#fertility-hero) :is(h2, .eyebrow), #fertility-clinician .grid > :is(div, figure), #fertility-options > div > .grid > div, #fertility-faq figure, #fertility-related-care li, #fertility-enquiry form",
      );
      const animations: gsap.core.Tween[] = [];
      targets.forEach((target) => {
        const top = target.getBoundingClientRect().top;
        if (top < 0) return;
        animations.push(gsap.fromTo(target, { y: 20, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: target, start: "top 72%", once: true },
        }));
      });
      return () => {
        animations.forEach((animation) => animation.kill());
        gsap.set(targets, { clearProps: "transform,opacity,visibility" });
      };
    });
    return () => mm.revert();
  }, []);

  return null;
}
