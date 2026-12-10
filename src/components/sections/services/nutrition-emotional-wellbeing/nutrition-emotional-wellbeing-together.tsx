import Image from "next/image";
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
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--nutr-band-sky)] ${styles.sectionCompact} ${styles.connectedCareBackground}`}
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
            <article key={pillar.title} className={styles.careCard}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                <Image
                  src={pillar.image}
                  alt=""
                  fill
                  sizes="(min-width: 1400px) 400px, (min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className={`mt-4 text-ink ${styles.careCardTitle}`}>{pillar.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft sm:text-base">{pillar.body}</p>
            </article>
          ))}
        </div>

        <div className={`mt-5 rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6 ${styles.coordinationCard}`}>
          <h3 className={`text-ink ${styles.careCardTitle} ${styles.coordinationTitle}`}>
            {nutritionTogether.coordinationTitle}
          </h3>
          <div className={`mt-4 grid gap-3 text-sm leading-[1.62] text-ink-soft md:grid-cols-3 md:gap-5 ${styles.coordinationGrid}`}>
            {nutritionTogether.coordinationBody.map((paragraph) => (
              <p key={paragraph} className={styles.coordinationItem}>{paragraph}</p>
            ))}
          </div>
        </div>
      </NutritionReveal>
    </section>
  );
}
