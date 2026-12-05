"use client";

import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle } from "@/components/ui/lucide";
import { useEffect, useState } from "react";
import { nutritionEnquiry, nutritionMobileCta } from "@/content/pages/nutrition-emotional-wellbeing";
import { cx } from "@/lib/cx";
import { NutritionImage } from "./nutrition-emotional-wellbeing-image";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

/**
 * Section 12 — Final Consultation CTA ("Your Well-being Deserves Space").
 * Clean closing CTA banner without an unrequested inline form.
 */
export function NutritionEnquiry() {
  return (
    <section
      id="nutrition-enquiry"
      aria-labelledby="nutrition-enquiry-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] bg-paper-dim/65 ${styles.sectionCompact}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white">
          <div className="grid items-stretch lg:grid-cols-[0.86fr_1.14fr]">
            <NutritionImage
              imageKey="closing"
              corner="none"
              aspect="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[20rem]"
              sizes="(max-width: 1023px) 92vw, (max-width: 1399px) 40vw, 565px"
            />

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <p className="eyebrow">{nutritionEnquiry.eyebrow}</p>
                <h2
                  id="nutrition-enquiry-heading"
                  className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
                >
                  {nutritionEnquiry.heading}
                </h2>

                <div className="mt-3.5 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
                  {nutritionEnquiry.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={nutritionEnquiry.primaryCta.href} className={`${styles.primaryBtn} ${styles.responsiveCta}`}>
                    <span>{nutritionEnquiry.primaryCta.label}</span>
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                  <a
                    href={nutritionEnquiry.secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.secondaryBtn} ${styles.responsiveCta}`}
                  >
                    <MessageCircle aria-hidden="true" className="size-3.5" />
                    <span>{nutritionEnquiry.secondaryCta.label}</span>
                  </a>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-border)] pt-4 text-xs text-ink-soft sm:text-sm">
                <span className="font-display font-semibold text-ink">
                  {nutritionEnquiry.clinicName}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-terracotta-deep" />
                  <span>{nutritionEnquiry.address}</span>
                </span>
                <span className="font-medium text-terracotta-deep">
                  {nutritionEnquiry.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>
      </NutritionReveal>
    </section>
  );
}

export function NutritionMobileEnquiryBar() {
  const [pastHero, setPastHero] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("nutrition-hero");
    const cta = document.getElementById("nutrition-enquiry");
    if (!hero || !cta) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    const ctaObserver = new IntersectionObserver(
      ([entry]) => setCtaVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );

    heroObserver.observe(hero);
    ctaObserver.observe(cta);

    return () => {
      heroObserver.disconnect();
      ctaObserver.disconnect();
    };
  }, []);

  const show = pastHero && !ctaVisible;

  return (
    <div
      className={cx(
        "fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-paper/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] backdrop-blur-md transition-[opacity,transform] duration-[var(--duration-base)] md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <Link
        href={nutritionMobileCta.href}
        tabIndex={show ? 0 : -1}
        className={`${styles.primaryBtn} w-full justify-center`}
      >
        <span>{nutritionMobileCta.label}</span>
        <ArrowRight aria-hidden="true" className="size-3.5" />
      </Link>
    </div>
  );
}
