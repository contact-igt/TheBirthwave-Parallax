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
      className={`relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.stagesSection}`}
    >
      <NutritionReveal className="container-birthwave">
        <header className="max-w-3xl">
          <p className="eyebrow">{nutritionStages.eyebrow}</p>
          <h2
            id="nutrition-stages-heading"
            className={`mt-3 font-display font-semibold text-ink ${styles.stagesHeading}`}
          >
            {nutritionStages.heading}
          </h2>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-ink-soft">
            {nutritionStages.intro}
          </p>
        </header>

        <ul role="list" className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {nutritionStages.stages.map((item) => (
            <li key={item.number} className={styles.stageCard}>
              <p className={`eyebrow ${styles.stageLabel}`}>{item.stage}</p>
              <h3 className={`mt-4 font-display font-semibold text-ink ${styles.stageTitle}`}>
                {item.subtitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ul>

        <p className={`mt-6 max-w-[76ch] text-sm leading-relaxed text-ink-soft ${styles.stagesNote}`}>
          {nutritionStages.closingNote}
        </p>
      </NutritionReveal>
    </section>
  );
}
