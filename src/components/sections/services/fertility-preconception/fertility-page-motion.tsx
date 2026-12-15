"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";

/** Adds a varied, page-specific scroll rhythm while keeping all content visible without JS. */
export function FertilityPageMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-fertility-page]");
    if (!root) return;
<<<<<<< Updated upstream
    return observeDeferredScrollReveal({
      root,
      selector: ":scope > section:not(#fertility-hero) :is(h2, .eyebrow), #fertility-clinician .grid > :is(div, figure), #fertility-options > div > .grid > div, #fertility-faq figure, #fertility-related-care li, #fertility-enquiry form",
      fromY: 20,
      duration: 0.7,
      ease: "power2.out",
      startPct: 72,
    });
=======

    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const created: gsap.core.Animation[] = [];
      const globalProgress = document.createElement("span");
      globalProgress.className = "fertility-page-progress";
      globalProgress.setAttribute("aria-hidden", "true");
      root.append(globalProgress);
      created.push(gsap.fromTo(globalProgress, { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.65 },
      }));

      const reveal = (element: HTMLElement, direction: "left" | "right" | "up", index = 0) => {
        if (element.dataset.fertilityMotion === "ready" || element.getBoundingClientRect().bottom < 0) return;
        element.dataset.fertilityMotion = "ready";
        const offset = direction === "left" ? -44 : direction === "right" ? 44 : 0;
        const tween = gsap.fromTo(element,
          { x: offset, y: direction === "up" ? 24 : 8, autoAlpha: 0 },
          {
            x: 0, y: 0, autoAlpha: 1, duration: 1.05, delay: Math.min(index, 4) * 0.06,
            ease: "power2.out", clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: element, start: "top 82%", once: true },
          },
        );
        created.push(tween);
      };

      const revealGroup = (selector: string, directions: readonly ("left" | "right" | "up")[], stagger = true) => {
        root.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
          reveal(element, directions[index % directions.length], stagger ? index : 0);
        });
      };

      // Section introductions alternate sides so the page has a visible rhythm.
      revealGroup("#fertility-who > .container-birthwave > :first-child", ["left"]);
      revealGroup("#fertility-who [data-fertility-motion-panel]", ["right"]);
      revealGroup("#fertility-covers > .container-birthwave > :first-child", ["right"]);
      revealGroup("#fertility-covers figure", ["left"]);
      revealGroup("#fertility-preparing > .container-birthwave > :first-child", ["left"]);
      revealGroup("#fertility-preparing ul > li", ["left", "up", "right"], false);
      revealGroup("#fertility-options > .container-birthwave > :first-child", ["right"]);
      revealGroup("#fertility-options > .container-birthwave > .grid > div", ["left", "right"]);
      revealGroup("#fertility-options > .container-birthwave > :last-child", ["up"]);
      revealGroup("#fertility-clinician > .container-birthwave > :first-child", ["left"]);
      revealGroup("#fertility-clinician .space-y-16 > div > :first-child", ["left"]);
      revealGroup("#fertility-clinician .space-y-16 > div > :last-child", ["right"]);
      revealGroup("#fertility-first-consultation > .container-birthwave > :first-child", ["left"]);
      revealGroup("#fertility-first-consultation ol > li", ["right"], false);
      revealGroup("#fertility-practical > .container-birthwave > :first-child", ["left"]);
      revealGroup("#fertility-practical > .container-birthwave > :last-child", ["right"]);
      revealGroup("#fertility-practical ul > li", ["left", "right"], false);
      revealGroup("#fertility-faq [class*='faqIntro']", ["left"]);
      revealGroup("#fertility-faq [class*='accordion'] > details:not([hidden])", ["right"], false);
      revealGroup("#fertility-related-care [class*='header']", ["left"]);
      revealGroup("#fertility-related-care [class*='grid'] > li", ["left", "up", "right"], false);
      revealGroup("#fertility-enquiry .container-birthwave > div > :first-child", ["left"]);
      revealGroup("#fertility-enquiry .container-birthwave > div > :last-child", ["right"]);

      // Give the preparation illustrations a soft, varied drift on larger screens.
      const mediaMotion = gsap.matchMedia();
      mediaMotion.add("(min-width: 769px)", () => {
        root.querySelectorAll<HTMLElement>("#fertility-preparing ul > li img").forEach((image, index) => {
          created.push(gsap.fromTo(image, { y: index % 2 === 0 ? -7 : 7 }, {
            y: index % 2 === 0 ? 7 : -7, ease: "none",
            scrollTrigger: { trigger: image.closest("section"), start: "top bottom", end: "bottom top", scrub: 1.2 },
          }));
        });
      });

      return () => {
        mediaMotion.revert();
        created.forEach((animation) => animation.kill());
        globalProgress.remove();
        root.querySelectorAll<HTMLElement>("[data-fertility-motion='ready']").forEach((element) => {
          delete element.dataset.fertilityMotion;
          gsap.set(element, { clearProps: "transform,opacity,visibility" });
        });
      };
    });

    return () => mm.revert();
>>>>>>> Stashed changes
  }, []);

  return null;
}
