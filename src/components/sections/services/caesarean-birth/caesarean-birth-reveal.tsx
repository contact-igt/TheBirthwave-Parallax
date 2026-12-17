"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export function CaesareanBirthReveal({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cx("caesarean-birth-reveal", className)}
    >
      {children}
    </div>
  );
}
