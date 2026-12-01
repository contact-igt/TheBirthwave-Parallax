import { nutritionTogether } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

/**
 * Section 05 — Two Parts of Your Well-being ("Connected Care").
 */
export function NutritionTogether() {
  return (
    <section
      id="nutrition-together"
      aria-labelledby="nutrition-together-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--nutr-band-sky)] ${styles.sectionCompact}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr] lg:items-end lg:gap-12">
          <div className="max-w-xl">
            <p className="eyebrow">{nutritionTogether.eyebrow}</p>
            <h2
              id="nutrition-together-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {nutritionTogether.heading}
            </h2>
          </div>

          <div className="space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {nutritionTogether.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {nutritionTogether.pillars.map((pillar) => (
            <article key={pillar.number} className={styles.careCard}>
              <div>
                <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-sky-deep">
                  {pillar.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{pillar.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
          <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
            {nutritionTogether.coordinationTitle}
          </h3>
          <div className="mt-2.5 grid gap-3 text-sm leading-[1.62] text-ink-soft md:grid-cols-3 md:gap-6">
            {nutritionTogether.coordinationBody.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </NutritionReveal>
    </section>
  );
}
