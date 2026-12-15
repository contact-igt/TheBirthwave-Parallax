"use client";

import type { ReactNode } from "react";
import { useScrollReveal } from "@/motion/scroll-scenes";
import { cx } from "@/lib/cx";

/** Visible by default; after hydration, add a small one-shot rise on entry. */
export function NutritionReveal({ className, children }: { className?: string; children: ReactNode }) {
  const { ref, revealed } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cx(
        "nutrition-reveal transition-transform duration-[var(--duration-base)] ease-[var(--ease-signature)] motion-reduce:translate-y-0",
        revealed ? "translate-y-0" : "translate-y-3",
        className,
      )}
    >
      {children}
    </div>
  );
}
