"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * The one below-fold entrance every section on this page shares — same
 * one-shot reveal as `BirthPrepReveal`/`PregnancyReveal`. `useScrollReveal`
 * never flips back once revealed, so content "remains visible on reverse
 * scroll," and already reports `revealed: true` immediately under reduced
 * motion.
 *
 * NO-JS SAFETY NET: `useScrollReveal`'s `revealed` state starts `false` and
 * only ever flips via an `IntersectionObserver` effect — every instance of
 * this component ships as `opacity-0` in the server-rendered HTML.
 * Without JS to ever run that effect, every section below the hero would
 * stay permanently invisible. The `normal-birth-reveal` class plus the
 * single `<noscript>` override in `normal-birth-delivery-landing-page.tsx`
 * forces every instance back to its settled, fully visible state when JS
 * is unavailable — the same pattern `birth-preparation-landing-page.tsx`
 * and `team-journey.tsx` already establish.
 */
export function NormalBirthReveal({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cx("normal-birth-reveal", className)}
    >
      {children}
    </div>
  );
}
