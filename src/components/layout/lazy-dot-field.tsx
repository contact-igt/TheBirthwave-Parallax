"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ComponentProps } from "react";
import type { DotField as DotFieldType } from "@/components/ui/backgrounds/dot-field";
import { useReducedMotion } from "@/motion/reduced-motion";
import { scheduleAfterInteractive } from "@/motion/after-interactive";

const DynamicDotField = dynamic(
  () => import("@/components/ui/backgrounds/dot-field").then((m) => m.DotField),
  { ssr: false },
);

export function LazyDotField(props: ComponentProps<typeof DotFieldType>) {
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    return scheduleAfterInteractive(() => setReady(true));
  }, [reducedMotion]);

  if (reducedMotion || !ready) return null;

  return <DynamicDotField {...props} />;
}
