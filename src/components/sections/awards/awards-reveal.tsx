"use client";

import type { ReactNode } from "react";
import { useScrollReveal } from "@/motion/scroll-scenes";
import { cx } from "@/lib/cx";

/**
 * Subtle fade-up reveal using `useScrollReveal`: visible in SSR HTML and when
 * JavaScript is disabled, and respects `prefers-reduced-motion` with no transition.
 */
export function AwardsReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, revealed } = useScrollReveal<HTMLDivElement>({ threshold: 0.12 });

  return (
    <div
      ref={ref}
      className={cx(
        "transition-[opacity,transform] duration-[var(--duration-base)] ease-[var(--ease-signature)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
