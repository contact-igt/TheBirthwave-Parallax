import { lactationBirthExperiences } from "@/content/pages/lactation";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

/**
 * Section 06 — Breastfeeding After Different Birth Experiences ("Your Birth Experience Matters").
 */
export function LactationBirthExperiences() {
  return (
    <section
      id="lactation-birth-experiences"
      aria-labelledby="lactation-birth-experiences-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:gap-10">
          <div className="max-w-xl">
            <p className="eyebrow">{lactationBirthExperiences.eyebrow}</p>
            <h2
              id="lactation-birth-experiences-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationBirthExperiences.heading}
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem] lg:justify-self-end">
            {lactationBirthExperiences.intro}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {lactationBirthExperiences.items.map((item) => (
            <article key={item.number} className={styles.careCard}>
              <div>
                <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep">
                  {item.number}
                </span>
                <h3 className="mt-2 font-display text-base leading-snug font-semibold text-ink">
                  {item.title}
                </h3>
                <div className="mt-2 space-y-2 text-[0.8125rem] leading-[1.58] text-ink-soft">
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 border-l-2 border-terracotta pl-3.5 text-xs leading-[1.6] font-medium text-ink-soft sm:text-sm">
          {lactationBirthExperiences.closingNote}
        </p>
      </LactationReveal>
    </section>
  );
}
