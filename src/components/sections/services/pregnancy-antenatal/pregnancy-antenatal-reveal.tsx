"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, type HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

/** Marks wrappers for the page animator after hydration. Server markup stays visible without JavaScript. */
export function PregnancyReveal({ className, children, ...attributes }: { className?: string; children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const ownsRevealMarker = !node.dataset.pregnancyReveal;
    if (ownsRevealMarker) node.dataset.pregnancyReveal = "up";
    return () => {
      if (ownsRevealMarker) delete node.dataset.pregnancyReveal;
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cx("pregnancy-motion-target", className)}
      {...attributes}
    >
      {children}
    </div>
  );
}
