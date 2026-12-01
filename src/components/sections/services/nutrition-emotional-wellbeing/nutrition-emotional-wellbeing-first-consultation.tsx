import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nutritionFirstConsultation } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionImage } from "./nutrition-emotional-wellbeing-image";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

/**
 * Section 09 — What to Expect From a Consultation ("Your First Step").
 */
export function NutritionFirstConsultation() {
  return (
    <section
      id="nutrition-first-consultation"
      aria-labelledby="nutrition-first-consultation-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--nutr-band-alt)] ${styles.sectionCompact}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-5">
            <NutritionImage
              imageKey="firstStep"
              corner="tl"
              aspect="aspect-[16/11]"
              sizes="(max-width: 1023px) 92vw, 440px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
              <h3 className="font-display text-base font-semibold text-ink">
                {nutritionFirstConsultation.reassuranceTitle}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">
                {nutritionFirstConsultation.reassuranceBody}
              </p>
            </div>
          </div>

          <div className="max-w-2xl">
            <p className="eyebrow">{nutritionFirstConsultation.eyebrow}</p>
            <h2
              id="nutrition-first-consultation-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {nutritionFirstConsultation.heading}
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {nutritionFirstConsultation.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ol className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {nutritionFirstConsultation.steps.map((step) => (
                <li key={step.number} className="grid gap-1.5 py-3.5 sm:grid-cols-[4.75rem_1fr] sm:gap-3">
                  <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase sm:pt-1">
                    Step {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-[1.58] text-ink-soft">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6">
              <Link href={nutritionFirstConsultation.cta.href} className={styles.primaryBtn}>
                <span>{nutritionFirstConsultation.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </NutritionReveal>
    </section>
  );
}
