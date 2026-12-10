"use client";

import { useEffect } from "react";
import { ensureScrollTriggerRegistered, gsap } from "@/motion/gsap-scroll";

/** Reveal elements when they themselves reach the viewport, including long sections. */
export function GynaecologyPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-gynaecology-page]");
    if (!page) return;
    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = page.querySelectorAll<HTMLElement>(
        "section:not(#gynaecology-hero) :is(h2, article, ol > li, .gynaecology-card, [data-gynaecology-image])",
      );
      const tweens: gsap.core.Tween[] = [];
      targets.forEach((target) => {
        const rect = target.getBoundingClientRect();
        if (rect.top < 0) return;
        tweens.push(gsap.fromTo(target, { y: 24, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out",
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
