import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { nutritionClinicians } from "@/content/pages/nutrition-emotional-wellbeing";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

/**
 * Section 08 — Meet the People Behind Your Care ("The Birthwave Care Team").
 * Compact 3-member care team grid using built portrait placeholders.
 */
export function NutritionClinician() {
  return (
    <section
      id="nutrition-clinician"
      aria-labelledby="nutrition-clinician-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-gradient-to-b from-paper-dim/55 via-paper to-paper-dim/35 ${styles.sectionCompact}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta" />
              <p className="eyebrow">{nutritionClinicians.eyebrow}</p>
            </div>
            <h2
              id="nutrition-clinician-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {nutritionClinicians.heading}
            </h2>
          </div>

          <Link href={nutritionClinicians.cta.href} className={styles.secondaryBtn}>
            <span>{nutritionClinicians.cta.label}</span>
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {nutritionClinicians.clinicians.map((clinician, index) => (
            <article
              key={clinician.id}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl rounded-tr-[2.25rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_14px_34px_-26px_rgba(36,26,23,0.2)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-terracotta via-coral/75 to-sky/75"
              />

              <div>
                <div className="flex items-start gap-4">
                  <div className="w-24 shrink-0">
                    <PortraitPlaceholder
                      photo={clinician.photo}
                      index={index}
                      shape="arch"
                      corner="tr"
                      sizes="(max-width: 639px) 96px, 96px"
                    />
                  </div>

                  <div className="min-w-0 pt-0.5">
                    <span className="inline-flex items-center rounded-full bg-terracotta/15 px-2.5 py-0.5 font-body text-[0.65rem] font-semibold tracking-[0.05em] text-terracotta-deep uppercase">
                      {clinician.role}
                    </span>
                    <h3 className="mt-2 font-display text-lg leading-snug font-semibold text-ink">
                      {clinician.name}
                    </h3>
                    <p className="mt-0.5 font-body text-xs font-medium text-ink-soft">
                      {clinician.credentials}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-3.5 text-[0.8125rem] leading-[1.6] text-ink-soft">
                  {clinician.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--color-border)] pt-3">
                <Link
                  href={clinician.profileHref}
                  className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-terracotta-deep underline underline-offset-4 hover:text-ink"
                >
                  <span>View profile</span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-ink-soft">
          {nutritionClinicians.note}
        </p>
      </NutritionReveal>
    </section>
  );
}
