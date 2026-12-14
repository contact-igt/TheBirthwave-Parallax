"use client";

import { useEffect, useRef } from "react";
import type { DoctorContent } from "@/content/doctors-content";
import { DoctorProfileContent } from "@/components/sections/doctors/doctor-profile-content";
import { useReducedMotion } from "@/motion/reduced-motion";
import { observeDoctorSectionReveal } from "@/motion/deferred-scroll-reveal";

export function DoctorProfileRow({ doctor, index }: { doctor: DoctorContent; index: number }) {
  const rowRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const el = rowRef.current;
    if (!el) return;

    return observeDoctorSectionReveal(el, 0.65);
  }, [reducedMotion]);

  return (
    <article
      ref={rowRef}
      className="relative py-10 sm:py-14 border-b border-[var(--color-border)] last:border-b-0"
    >
      <div className="grid gap-8 sm:grid-cols-[1.15fr_0.85fr] lg:grid-cols-[1.2fr_0.8fr] sm:items-center sm:gap-12 lg:gap-16">
        <DoctorProfileContent
          doctor={doctor}
          index={index}
          drift
          portraitWrapperClassName="relative block w-full max-w-[320px] sm:max-w-[340px] mx-auto order-1 sm:order-2"
          contentClassName="max-w-[38rem] order-2 sm:order-1"
        />
      </div>
    </article>
  );
}
