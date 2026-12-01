import { ClipboardList, Compass, Ear, RefreshCw, Sprout } from "lucide-react";
import { nutritionApproach } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

const STEP_ICONS = {
  ear: Ear,
  clipboard: ClipboardList,
  compass: Compass,
  sprout: Sprout,
  refresh: RefreshCw,
} as const;

/**
 * Section 07 — The Birthwave Approach ("Care That Begins With Understanding").
 */
export function NutritionApproach() {
  return (
    <section
      id="nutrition-approach"
      aria-labelledby="nutrition-approach-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="max-w-2xl">
          <p className="eyebrow">{nutritionApproach.eyebrow}</p>
          <h2
            id="nutrition-approach-heading"
            className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {nutritionApproach.heading}
          </h2>
          <div className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {nutritionApproach.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <ol className={`mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5 ${styles.approachTimeline}`}>
          {nutritionApproach.steps.map((step) => {
            const Icon = STEP_ICONS[step.icon];
            return (
              <li key={step.number} className="relative z-10 flex flex-col items-start lg:items-center lg:text-center">
                <div className="flex size-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-paper-dim text-terracotta-deep">
                  <Icon aria-hidden="true" className="size-4.5" strokeWidth={1.75} />
                </div>

                <span className="mt-3 font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
                  {step.number} — {step.title}
                </span>
                <h3 className="mt-1 font-display text-[0.9375rem] font-semibold text-ink">
                  {step.summary}
                </h3>
                <p className="mt-1.5 text-[0.8125rem] leading-[1.55] text-ink-soft">{step.body}</p>
              </li>
            );
          })}
        </ol>

        <p className="mt-8 border-t border-[var(--color-border)] pt-5 text-xs font-medium text-ink-soft sm:text-sm lg:text-center">
          {nutritionApproach.closingNote}
        </p>
      </NutritionReveal>
    </section>
  );
}
