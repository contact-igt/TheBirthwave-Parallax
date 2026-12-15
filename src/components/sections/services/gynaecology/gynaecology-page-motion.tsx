"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";

/** One coordinated scroll motion layer for the gynaecology landing page. */
export function GynaecologyPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-gynaecology-page]");
    if (!page) return;
<<<<<<< Updated upstream
    return observeDeferredScrollReveal({
      root: page,
      selector: "section:not(#gynaecology-hero) :is(h2, article, ol > li, .gynaecology-card, [data-gynaecology-image])",
      fromY: 24,
      duration: 0.8,
      ease: "power3.out",
      startPct: 78,
    });
=======

    ensureScrollTriggerRegistered();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const animations: gsap.core.Animation[] = [];
      const progress = document.createElement("span");
      progress.className = "gynaecology-page-progress";
      progress.setAttribute("aria-hidden", "true");
      page.append(progress);
      animations.push(gsap.fromTo(progress, { scaleX: 0 }, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: page, start: "top top", end: "bottom bottom", scrub: 0.6 },
      }));

      const addReveal = (
        elements: NodeListOf<HTMLElement> | HTMLElement[],
        direction: "left" | "right" | "up" = "up",
        stagger = 0.07,
      ) => {
        elements.forEach((element, index) => {
          if (element.dataset.gynaecologyMotion === "ready" || element.getBoundingClientRect().bottom < 0) return;
          element.dataset.gynaecologyMotion = "ready";
          const x = direction === "left" ? -32 : direction === "right" ? 32 : 0;
          const y = direction === "up" ? 18 : 6;
          animations.push(gsap.fromTo(element,
            { x, y, autoAlpha: 0 },
            {
              x: 0,
              y: 0,
              autoAlpha: 1,
              duration: 0.82,
              delay: Math.min(index, 5) * stagger,
              ease: "power2.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: element, start: "top 84%", once: true },
            },
          ));
        });
      };

      const reveal = (selector: string, direction: "left" | "right" | "up" = "up", stagger = 0.07) => {
        addReveal(page.querySelectorAll<HTMLElement>(selector), direction, stagger);
      };

      const addScrubbedCards = (selector: string, variant: "care" | "wellness") => {
        page.querySelectorAll<HTMLElement>(selector).forEach((card, index) => {
          const motionTarget = card.firstElementChild instanceof HTMLElement ? card.firstElementChild : card;
          const side = index % 2 === 0 ? -1 : 1;
          const start = variant === "care"
            ? { x: side * 42, y: 30, rotate: side * 1.1, scale: 0.95 }
            : { x: side * 34, y: index < 2 ? 38 : 22, rotate: side * 0.7, scale: 0.94 };
          animations.push(gsap.fromTo(motionTarget,
            { ...start, autoAlpha: 0.35 },
            {
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "bottom 96%",
                end: "center 58%",
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            },
          ));
        });
      };

      // Split layouts enter from opposite sides to guide the eye across each section.
      reveal("#gynaecology-hero .heroCopy", "left", 0.06);
      reveal("#gynaecology-hero .heroMedia", "right", 0);
      reveal("#gynaecology-who .container-birthwave > :first-child", "left");
      reveal("#gynaecology-who .container-birthwave > :last-child", "right");
      reveal("#gynaecology-care-areas .container-birthwave > :first-child", "left");
      addScrubbedCards("#gynaecology-care-areas article", "care");
      reveal("#gynaecology-care-areas [class*='guidanceNote']", "right", 0);
      reveal("#gynaecology-hormonal-health .container-birthwave > :first-child > :first-child", "left");
      reveal("#gynaecology-hormonal-health .container-birthwave > :first-child > :last-child", "right");
      reveal("#gynaecology-hormonal-health ol > li", "right", 0.055);
      reveal("#gynaecology-conditions .container-birthwave > :first-child", "left");
      reveal("#gynaecology-conditions .container-birthwave > :last-child", "right");
      reveal("#gynaecology-approach .approachHeader", "left");
      const approachSteps = Array.from(page.querySelectorAll<HTMLElement>("#gynaecology-approach [data-gynaecology-approach-step]"));
      const approachMotion = [
        { x: -42, y: 18, rotate: -1.2, scale: 0.96 },
        { x: 0, y: 34, rotate: 0, scale: 0.94 },
        { x: 42, y: 18, rotate: 1.2, scale: 0.96 },
        { x: -30, y: 30, rotate: 1, scale: 0.95 },
        { x: 30, y: 30, rotate: -1, scale: 0.95 },
      ] as const;
      approachSteps.forEach((step, index) => {
        const start = approachMotion[index % approachMotion.length];
        animations.push(gsap.fromTo(step,
          { ...start, autoAlpha: 0.25, filter: "blur(3px)" },
          {
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            autoAlpha: 1,
            filter: "blur(0px)",
            ease: "none",
            scrollTrigger: {
              trigger: step,
              start: "bottom 96%",
              end: "center 56%",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          },
        ));
      });
      reveal("#gynaecology-first-consultation .container-birthwave > :first-child", "left");
      reveal("#gynaecology-first-consultation h2", "right", 0);
      page.querySelectorAll<HTMLElement>("#gynaecology-first-consultation [data-gynaecology-consultation-step]").forEach((step, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        animations.push(gsap.fromTo(step,
          { x: direction * 40, y: 26, scale: 0.96, autoAlpha: 0.25 },
          {
            x: 0,
            y: 0,
            scale: 1,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: step,
              start: "bottom 96%",
              end: "center 56%",
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          },
        ));
      });
      reveal("#gynaecology-clinician .container-birthwave > :first-child > :first-child", "left");
      reveal("#gynaecology-clinician article", "right", 0);
      reveal("#gynaecology-connected-wellness .container-birthwave > :first-child > :first-child", "left");
      reveal("#gynaecology-connected-wellness .container-birthwave > :first-child > :last-child", "right");
      addScrubbedCards("#gynaecology-connected-wellness article", "wellness");
      reveal("#gynaecology-visit .container-birthwave > :first-child", "left");
      reveal("#gynaecology-visit .container-birthwave > :last-child", "right");
      reveal("#gynaecology-faq [class*='faqIntro']", "left");
      reveal("#gynaecology-faq [class*='accordion'] > details:not([hidden])", "right", 0.055);
      reveal("#gynaecology-enquiry .container-birthwave > :first-child", "left");
      reveal("#gynaecology-enquiry .container-birthwave > :last-child", "right");

      // Restrained photo drift is desktop-only and tied directly to scroll position.
      const desktop = gsap.matchMedia();
      desktop.add("(min-width: 900px)", () => {
        const heroFrame = page.querySelector<HTMLElement>("#gynaecology-hero [class*='heroVisual']");
        const heroSection = page.querySelector<HTMLElement>("#gynaecology-hero");
        if (heroFrame && heroSection) {
          animations.push(gsap.fromTo(heroFrame, { y: -8 }, {
            y: 8,
            ease: "none",
            scrollTrigger: { trigger: heroSection, start: "top top", end: "bottom top", scrub: 0.8 },
          }));
        }
        page.querySelectorAll<HTMLElement>("[data-gynaecology-image]").forEach((image) => {
          animations.push(gsap.fromTo(image, { y: -6 }, {
            y: 6,
            ease: "none",
            scrollTrigger: {
              trigger: image.closest("section"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }));
        });
      });

      return () => {
        desktop.revert();
        animations.forEach((animation) => animation.kill());
        progress.remove();
        page.querySelectorAll<HTMLElement>("[data-gynaecology-motion='ready']").forEach((element) => {
          delete element.dataset.gynaecologyMotion;
          gsap.set(element, { clearProps: "transform,opacity,visibility" });
        });
      };
    });

    return () => media.revert();
>>>>>>> Stashed changes
  }, []);

  return null;
}
