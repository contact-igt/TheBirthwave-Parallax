"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** Structural scope for targeted section animations. Content stays visible
 * in server-rendered HTML; the page motion helper animates selected children. */
export function PostpartumReveal({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cx("postpartum-reveal", className)}
    >
      {children}
    </div>
  );
}
