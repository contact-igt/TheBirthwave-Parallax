"use client";

import type { ReactNode } from "react";

/**
 * The one below-fold entrance every section on this page shares — same
 * ~420ms/12px settle every other dedicated landing page already uses
 * (`PregnancyReveal`, `FertilityReveal`, `VaginismusReveal`). One-shot
 * `IntersectionObserver` via `useScrollReveal`; already reports
 * `revealed: true` immediately under reduced motion.
 */
export function GynaecologyReveal({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={className}>{children}</div>;
}
