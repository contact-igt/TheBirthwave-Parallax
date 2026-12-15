"use client";

import { useEffect } from "react";
<<<<<<< Updated upstream
import { observeDeferredScrollReveal } from "@/motion/deferred-scroll-reveal";
=======
>>>>>>> Stashed changes

/** Page-scoped, one-shot reveals. Targets are always visible in markup and
 * only gain their starting state after the observer has been attached. */
export function PregnancyPageMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-pregnancy-page]");
<<<<<<< Updated upstream
    if (!page) return;
    return observeDeferredScrollReveal({
      root: page,
      selector: "section:not(#pregnancy-hero) :is(h2, article, figure, ol > li, [data-pregnancy-motion-card], [data-pregnancy-image])",
      fromY: 20,
      duration: 0.72,
      ease: "power2.out",
      startPct: 78,
    });
=======
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = page.querySelectorAll<HTMLElement>("[data-pregnancy-reveal]");
    const faqItems = Array.from(page.querySelectorAll<HTMLElement>("[data-pregnancy-faq-motion] > details:not([hidden])"));
    const extraTargets = Array.from(page.querySelectorAll<HTMLElement>("[data-pregnancy-motion-extra]"));
    const allTargets = [...targets, ...faqItems, ...extraTargets];
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        const node = target as HTMLElement;
        node.dataset.pregnancyRevealed = "true";
        currentObserver.unobserve(node);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });

    allTargets.forEach((target, index) => {
      target.dataset.pregnancyMotionReady = "true";
      if (faqItems.includes(target)) {
        target.dataset.pregnancyReveal = "up";
        target.dataset.pregnancyDelay = `${(index % 4) * 45}ms`;
      } else if (extraTargets.includes(target)) {
        target.dataset.pregnancyReveal = target.dataset.pregnancyMotionExtra ?? "up";
      }
      const delay = target.dataset.pregnancyDelay;
      if (delay) {
        const numericDelay = Number(delay);
        target.style.setProperty("--pregnancy-motion-delay", Number.isFinite(numericDelay) ? `${numericDelay * 1000}ms` : delay);
      }
      target.style.setProperty("--pregnancy-motion-duration", faqItems.includes(target) ? "480ms" : target.dataset.pregnancyReveal === "left" || target.dataset.pregnancyReveal === "right" ? "660ms" : "540ms");
      observer.observe(target);
    });

    const revealVisibleTargets = () => {
      allTargets.forEach((target) => {
        if (target.getBoundingClientRect().bottom >= 0 && target.getBoundingClientRect().top <= window.innerHeight) {
          target.dataset.pregnancyRevealed = "true";
          observer.unobserve(target);
        }
      });
    };
    revealVisibleTargets();
    window.addEventListener("pageshow", revealVisibleTargets);

    return () => {
      observer.disconnect();
      window.removeEventListener("pageshow", revealVisibleTargets);
      allTargets.forEach((target) => {
        delete target.dataset.pregnancyMotionReady;
        delete target.dataset.pregnancyRevealed;
        target.style.removeProperty("--pregnancy-motion-delay");
        target.style.removeProperty("--pregnancy-motion-duration");
        if (faqItems.includes(target) || extraTargets.includes(target)) {
          delete target.dataset.pregnancyReveal;
          delete target.dataset.pregnancyDelay;
        }
      });
    };
>>>>>>> Stashed changes
  }, []);
  return null;
}
