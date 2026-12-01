import { nutritionStages } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

/**
 * Section 10 — Support Beyond One Appointment ("As Your Pregnancy Progresses").
 */
export function NutritionStages() {
  return (
    <section
      id="nutrition-stages"
      aria-labelledby="nutrition-stages-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:gap-10">
          <div className="max-w-xl">
            <p className="eyebrow">{nutritionStages.eyebrow}</p>
            <h2
              id="nutrition-stages-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {nutritionStages.heading}
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem] lg:justify-self-end">
            {nutritionStages.intro}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nutritionStages.stages.map((item) => (
            <article key={item.number} className={styles.careCard}>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
                    {item.stage}
                  </span>
                  <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-ink-soft/75">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-base leading-snug font-semibold text-ink">
                  {item.subtitle}
                </h3>
                <p className="mt-2 text-[0.8125rem] leading-[1.58] text-ink-soft">{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-7 border-t border-[var(--color-border)] pt-5 text-xs font-medium text-ink-soft sm:text-sm">
          {nutritionStages.closingNote}
        </p>
      </NutritionReveal>
    </section>
  );
}
