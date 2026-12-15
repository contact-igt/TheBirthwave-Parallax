"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Compatibility wrapper for the section markup. Newborn sequences are owned
 * by ServicePageMotion; this wrapper deliberately does not animate so an
 * element can never be hidden by two motion systems.
 */
export function NewbornReveal({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cx("newborn-reveal", className)}
    >
      {children}
    </div>
  );
}
