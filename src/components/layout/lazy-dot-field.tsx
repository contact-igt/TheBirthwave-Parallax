"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import type { DotField as DotFieldType } from "@/components/ui/backgrounds/dot-field";

const DynamicDotField = dynamic(
  () => import("@/components/ui/backgrounds/dot-field").then((m) => m.DotField),
  { ssr: false },
);

export function LazyDotField(props: ComponentProps<typeof DotFieldType>) {
  return <DynamicDotField {...props} />;
}
