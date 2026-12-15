"use client";

import { useEffect } from "react";
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";
import styles from "./vaginismus-page.module.css";

/** Section-aware motion for the Vaginismus & Intimate Wellness page. */
export function VaginismusPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-vaginismus-page]");
    if (!page) return;
<<<<<<< Updated upstream
    return observeDeferredScrollReveal({
      root: page,
      selector: `section:not(#vaginismus-hero) :is(h2, article, figure, ol > li, [data-vaginismus-image], [data-vaginismus-motion-card], .${styles.pillar}, .${styles.appointmentStep}, .${styles.relevanceItem}, .${styles.domain})`,
      fromY: 20,
      duration: 0.72,
      ease: "power2.out",
      startPct: 78,
    });
=======

    ensureScrollTriggerRegistered();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const animations: gsap.core.Animation[] = [];
      const progress = document.createElement("span");
      progress.className = "vaginismus-page-progress";
      progress.setAttribute("aria-hidden", "true");
      page.append(progress);
      animations.push(gsap.fromTo(progress, { scaleX: 0 }, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: page, start: "top top", end: "bottom bottom", scrub: 0.6 },
      }));

      const revealElement = (element: HTMLElement, direction: "left" | "right" | "up", delay = 0) => {
        const rect = element.getBoundingClientRect();
        if (element.dataset.vaginismusMotion === "ready" || rect.top <= window.innerHeight * 0.84) return;
        element.dataset.vaginismusMotion = "ready";
        const x = direction === "left" ? -34 : direction === "right" ? 34 : 0;
        const y = direction === "up" ? 22 : 7;
        animations.push(gsap.fromTo(element,
          { x, y, autoAlpha: 0 },
          {
            x: 0,
            y: 0,
            autoAlpha: 1,
            duration: 0.78,
            delay,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: element, start: "top 84%", once: true },
          },
        ));
      };

      const reveal = (selector: string, direction: "left" | "right" | "up" = "up", stagger = 0.065) => {
        page.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
          revealElement(element, direction, Math.min(index, 5) * stagger);
        });
      };

      // Understanding: editorial split, then a measured cascade through evidence cards.
      reveal("#vaginismus-what-is > .container-birthwave > :is(p, h2)", "left", 0.04);
      reveal("#vaginismus-what-is [data-vaginismus-motion-card]", "up", 0.1);
      reveal("#vaginismus-what-is [class*='symptomPanel']", "right", 0);
      reveal("#vaginismus-who .container-birthwave > div:first-child > :first-child", "left", 0);
      reveal("#vaginismus-who h2", "right", 0);
      reveal("#vaginismus-who [class*='relevanceItem']", "right", 0.055);
      reveal("#vaginismus-care-comparison-heading", "left", 0);
      reveal("#vaginismus-care-comparison-heading + div > p", "up", 0.06);
      reveal("#vaginismus-comparison-table-heading", "up", 0);
      reveal("#vaginismus-who [class*='careComparisonTable'] thead tr", "left", 0);
      reveal("#vaginismus-who [class*='careComparisonTable'] tbody tr", "up", 0.065);
      reveal("#vaginismus-who [class*='mobileComparisonRow']", "up", 0.08);
      reveal("#vaginismus-who [class*='comparisonPanel'] > div:last-child > div.mt-8 > p", "up", 0.06);

      // Patient reassurance: the two text columns arrive from their reading sides.
      reveal("#vaginismus-feel-heard .container-birthwave > :first-child", "left", 0);
      reveal("#vaginismus-feel-heard .container-birthwave > :last-child > :first-child", "left", 0);
      reveal("#vaginismus-feel-heard .container-birthwave > :last-child > :last-child", "right", 0);

      // Visit steps and support frameworks use staggered, alternating card movement.
      reveal("#vaginismus-covers .container-birthwave > div > :first-child", "left", 0);
      reveal("#vaginismus-covers .container-birthwave > div > :last-child > :is(h2, p.eyebrow)", "right", 0.04);
      reveal(`#vaginismus-covers .${styles.appointmentStep}`, "right", 0.08);
      page.querySelectorAll<HTMLElement>(`#vaginismus-support-work .${styles.pillar}`).forEach((card) => {
        animations.push(gsap.fromTo(card,
          { y: 64, scale: 0.96, autoAlpha: 0.2 },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 96%",
              end: "top 58%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        ));
      });
      reveal("#vaginismus-support-work .container-birthwave > :first-child", "left", 0);
      reveal(`#vaginismus-whole-person .${styles.domain}`, "up", 0.09);
      reveal("#vaginismus-whole-person .container-birthwave > :first-child", "left", 0);

      // Care at your pace: image and guidance enter opposite ways, list follows one by one.
      reveal("#vaginismus-pace h2", "left", 0);
      reveal("#vaginismus-pace [data-vaginismus-image]", "right", 0);
      reveal(`#vaginismus-pace .${styles.paceStep}`, "left", 0.07);

      // Team, consultation, practical guidance and conversion sections.
      reveal("#vaginismus-clinician h2", "left", 0);
      reveal("#vaginismus-clinician article", "right", 0.09);
      reveal("#vaginismus-first-consultation h2", "left", 0);
      reveal("#vaginismus-first-consultation [data-vaginismus-motion-card]", "right", 0.08);
      reveal("#vaginismus-first-consultation [data-vaginismus-image]", "right", 0);
      reveal("#vaginismus-practical .container-birthwave > :first-child", "left", 0);
      reveal("#vaginismus-practical h2", "right", 0);
      reveal("#vaginismus-practical .container-birthwave > :last-child > .grid > div", "up", 0.07);
      reveal("#vaginismus-faq [class*='faqIntro']", "left", 0);
      reveal("#vaginismus-faq [class*='accordion'] > details:not([hidden])", "right", 0.045);
      reveal("#vaginismus-related-care [class*='header']", "left", 0);
      reveal("#vaginismus-related-care [class*='grid'] > li", "up", 0.08);
      reveal("#vaginismus-enquiry .container-birthwave > div > :first-child", "left", 0);
      reveal("#vaginismus-enquiry .container-birthwave > div > :last-child", "right", 0);

      // A tiny desktop-only image drift adds depth without pinning or slowing the page.
      const desktop = gsap.matchMedia();
      desktop.add("(min-width: 900px)", () => {
        page.querySelectorAll<HTMLElement>("section:not(#vaginismus-hero) [data-vaginismus-image]").forEach((image) => {
          animations.push(gsap.fromTo(image, { y: -5 }, {
            y: 5,
            ease: "none",
            scrollTrigger: { trigger: image.closest("section"), start: "top bottom", end: "bottom top", scrub: 1 },
          }));
        });
      });

      return () => {
        desktop.revert();
        animations.forEach((animation) => animation.kill());
        progress.remove();
        page.querySelectorAll<HTMLElement>("[data-vaginismus-motion='ready']").forEach((element) => {
          delete element.dataset.vaginismusMotion;
          gsap.set(element, { clearProps: "transform,opacity,visibility" });
        });
      };
    });

    return () => media.revert();
>>>>>>> Stashed changes
  }, []);

  return null;
}
