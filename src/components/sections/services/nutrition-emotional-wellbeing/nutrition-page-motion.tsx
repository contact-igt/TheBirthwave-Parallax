"use client";

import { useEffect } from "react";
<<<<<<< Updated upstream
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";
import styles from "./nutrition-page.module.css";
=======
import { ensureScrollTriggerRegistered, gsap } from "@/motion/gsap-scroll";
>>>>>>> Stashed changes

/** Page-scoped scroll choreography. */
export function NutritionPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-nutrition-page]");
    if (!page) return;
<<<<<<< Updated upstream
    return observeDeferredScrollReveal({
      root: page,
      selector: `section:not(#nutrition-hero) :is(h2, article, figure, ol > li, [data-nutrition-image], .${styles.stageCard}, .${styles.careCard}, .${styles.emotionalCard})`,
      fromY: 22,
      duration: 0.76,
      ease: "power2.out",
      startPct: 78,
    });
=======

    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const once = { once: true };
        const reveal = (target: Element | null, x: number, y: number, delay = 0) => {
          if (!target || (target as HTMLElement).getBoundingClientRect().bottom < 0) return;
          gsap.fromTo(target, { autoAlpha: 0, x, y }, {
            autoAlpha: 1, x: 0, y: 0, delay, duration: 0.72,
            ease: "power2.out", clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: target, start: "top 82%", ...once },
          });
        };
        const group = (selector: string, fromY = 18, stagger = 0.11, triggerSelector?: string) => {
          const items = page.querySelectorAll<HTMLElement>(selector);
          const visibleItems = Array.from(items).filter((item) => item.getBoundingClientRect().bottom >= 0);
          if (!visibleItems.length) return;
          const trigger = triggerSelector ? page.querySelector<HTMLElement>(triggerSelector) : visibleItems[0];
          gsap.fromTo(visibleItems, { autoAlpha: 0, y: fromY }, {
            autoAlpha: 1, y: 0, duration: 0.62, stagger,
            ease: "power2.out", clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: trigger ?? visibleItems[0], start: "top 84%", ...once },
          });
        };

        // Alternating editorial splits, with each section carrying its own cadence.
        reveal(page.querySelector("#nutrition-intro .nutrition-reveal > div > div:first-child"), -20, 7);
        reveal(page.querySelector("#nutrition-intro .nutrition-reveal > div > div:last-child"), 12, 12, 0.08);
        group("#nutrition-intro dl > div", 14, 0.075, "#nutrition-intro dl");

        const emotionalSplit = page.querySelector("#nutrition-emotional .nutrition-reveal > div:first-child");
        reveal(emotionalSplit?.children[0] ?? null, -18, 8);
        reveal(emotionalSplit?.children[1] ?? null, 16, 10, 0.08);
        group("#nutrition-emotional article", 20, 0.09, "#nutrition-emotional .grid.grid-cols-1");

        const coversSplit = page.querySelector("#nutrition-covers .nutrition-reveal > div");
        reveal(coversSplit?.children[0] ?? null, -18, 8);
        group("#nutrition-covers ol > li", 18, 0.085, "#nutrition-covers ol");

        const togetherSplit = page.querySelector("#nutrition-together .nutrition-reveal > div > .grid:first-child");
        reveal(togetherSplit?.children[0] ?? null, -16, 8);
        reveal(togetherSplit?.children[1] ?? null, 16, 8, 0.06);
        group("#nutrition-together article", 18, 0.1, "#nutrition-together .grid.grid-cols-1");
        reveal(page.querySelector("#nutrition-together .nutrition-reveal > div > div:last-child"), 0, 12, 0.05);

        // Shorter list rows use smaller travel so scan order stays comfortable.
        const supportSplit = page.querySelector("#nutrition-when-to-seek .nutrition-reveal > div");
        reveal(supportSplit?.children[0] ?? null, -16, 8);
        reveal(supportSplit?.children[1] ?? null, 16, 8, 0.08);
        group("#nutrition-when-to-seek .nutrition-reveal > div > div:last-child > div", 14, 0.09, "#nutrition-when-to-seek .nutrition-reveal > div > div:last-child");
        group("#nutrition-when-to-seek ul > li", 12, 0.06, "#nutrition-when-to-seek ul");
        group("#nutrition-approach li", 14, 0.09, "#nutrition-approach ol");

        const clinicianGrid = page.querySelector("#nutrition-clinician .nutrition-reveal > div:first-child");
        reveal(clinicianGrid?.children[0] ?? null, -16, 8);
        reveal(clinicianGrid?.children[1] ?? null, 16, 8, 0.08);
        group("#nutrition-clinician .nutrition-reveal > div:last-child article", 16, 0.1, "#nutrition-clinician .nutrition-reveal > div:last-child .grid");

        const consultationGrid = page.querySelector("#nutrition-first-consultation .nutrition-reveal > div");
        reveal(consultationGrid?.children[0] ?? null, 12, 10);
        reveal(consultationGrid?.children[1] ?? null, -16, 8, 0.08);
        group("#nutrition-first-consultation ol > li", 13, 0.075, "#nutrition-first-consultation ol");

        reveal(page.querySelector("#nutrition-stages header"), 0, 12);
        group("#nutrition-stages li", 17, 0.1, "#nutrition-stages ul");

        // The shared FAQ uses CSS-module classes. Animate its stable two-column
        // children only; nested details and controls remain stationary.
        const faqGrid = page.querySelector("#nutrition-faq .container-birthwave > div");
        reveal(faqGrid?.children[0] ?? null, -16, 8);
        reveal(faqGrid?.children[1] ?? null, 16, 8, 0.06);

        // Keep the enquiry shell and form fields static to avoid focus/scroll surprises.
        reveal(page.querySelector("#nutrition-enquiry .container-birthwave > div"), 0, 14);
      }, page);

      return () => ctx.revert();
    });

    return () => mm.revert();
>>>>>>> Stashed changes
  }, []);

  return null;
}
