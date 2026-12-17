"use client";

import { scheduleAfterInteractive } from "@/motion/after-interactive";

export interface DeferredScrollRevealOptions {
  root: ParentNode;
  selector: string;
  fromY?: number;
  duration?: number;
  ease?: string;
  startPct?: number;
}

/**
 * Defers GSAP ScrollTrigger setup until idle/interaction, skips under
 * reduced motion, and only hides elements that remain below the reveal
 * trigger line once GSAP has finished loading.
 */
export function observeDeferredScrollReveal({
  root,
  selector,
  fromY = 20,
  duration = 0.75,
  ease = "power2.out",
  startPct = 78,
}: DeferredScrollRevealOptions): () => void {
  let cancelled = false;
  let revert: (() => void) | undefined;

  const cancelSchedule = scheduleAfterInteractive(() => {
    void import("@/motion/gsap-scroll").then(({ ensureScrollTriggerRegistered, gsap }) => {
      if (cancelled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      ensureScrollTriggerRegistered();
      const triggerRatio = startPct / 100;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = root.querySelectorAll<HTMLElement>(selector);
        const tweens: gsap.core.Tween[] = [];
        const focusCleanups: Array<() => void> = [];

        targets.forEach((target) => {
          const rect = target.getBoundingClientRect();
          // Leave elements already in view or scrolled past untouched and visible.
          if (rect.top <= window.innerHeight * triggerRatio) return;

          const tween = gsap.fromTo(
            target,
            { y: fromY, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration,
              ease,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: target,
                start: `top ${startPct}%`,
                once: true,
              },
            },
          );

          const revealOnFocus = () => {
            tween.scrollTrigger?.kill();
            tween.kill();
            gsap.set(target, { clearProps: "transform,opacity" });
          };
          target.addEventListener("focusin", revealOnFocus, { once: true });
          focusCleanups.push(() => target.removeEventListener("focusin", revealOnFocus));
          tweens.push(tween);
        });

        return () => {
          focusCleanups.forEach((cleanup) => cleanup());
          tweens.forEach((tween) => tween.kill());
          gsap.set(targets, { clearProps: "transform,opacity" });
        };
      });

      revert = () => mm.revert();
    });
  });

  return () => {
    cancelled = true;
    cancelSchedule();
    revert?.();
  };
}

/**
 * Shared reveal for doctor sections (`FounderSection`, `DoctorProfileRow`).
 * Content renders visible by default and is only hidden once GSAP loads if the
 * row is still below the viewport trigger line.
 */
export function observeDoctorSectionReveal(el: HTMLElement, duration: number): () => void {
  const imgEl = el.querySelector<HTMLElement>("[data-doctor-image]");
  const contentEl = el.querySelector<HTMLElement>("[data-doctor-content]");
  if (!imgEl || !contentEl) return () => {};

  // Leave above-the-fold / already-reached sections visible immediately.
  if (el.getBoundingClientRect().top <= window.innerHeight * 0.82) {
    return () => {};
  }

  let cancelled = false;
  let ctx: { revert: () => void } | undefined;

  const cancelSchedule = scheduleAfterInteractive(() => {
    void import("@/motion/gsap-scroll").then(({ ensureScrollTriggerRegistered, gsap }) => {
      if (cancelled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.82) return;

      ensureScrollTriggerRegistered();
      ctx = gsap.context(() => {
        gsap.set(imgEl, { opacity: 0, y: 16, scale: 0.98 });
        gsap.set(contentEl, { opacity: 0, y: 16 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
          onComplete: () => {
            gsap.set([imgEl, contentEl], { clearProps: "transform,opacity" });
          },
        });

        tl.to(imgEl, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration,
          ease: "power2.out",
        }).to(
          contentEl,
          {
            opacity: 1,
            y: 0,
            duration,
            ease: "power2.out",
          },
          "-=0.5",
        );
      }, el);
    });
  });

  return () => {
    cancelled = true;
    cancelSchedule();
    ctx?.revert();
  };
}
