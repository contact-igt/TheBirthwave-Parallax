"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Structural wrapper only. Lactation's page motion targets the actual
 * editorial blocks, cards and lists inside it so each section has a
 * deliberate sequence. Content stays visible in server rendered HTML.
 */
export function LactationReveal({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cx("lactation-reveal", className)}
    >
      {children}
    </div>
  );
}
