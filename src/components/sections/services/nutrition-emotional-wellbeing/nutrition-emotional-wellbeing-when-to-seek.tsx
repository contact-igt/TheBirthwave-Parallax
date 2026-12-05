import { AlertCircle, Check, HeartHandshake } from "@/components/ui/lucide";
import { nutritionWhenToSeek } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionReveal } from "./nutrition-emotional-wellbeing-reveal";
import styles from "./nutrition-page.module.css";

/**
 * Section 06 — When to Seek More Support ("Recognising Your Needs").
 */
export function NutritionWhenToSeek() {
  return (
    <section
      id="nutrition-when-to-seek"
      aria-labelledby="nutrition-when-to-seek-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--nutr-band-coral)] ${styles.sectionCompact} ${styles.whenToSeekBackground}`}
    >
      <NutritionReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-start lg:gap-12">
          <div className="max-w-xl">
            <p className="eyebrow">{nutritionWhenToSeek.eyebrow}</p>
            <h2
              id="nutrition-when-to-seek-heading"
              className={`mt-3 text-ink ${styles.supportHeading}`}
            >
              {nutritionWhenToSeek.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {nutritionWhenToSeek.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-white/65 p-5 sm:p-6">
              <h3 className={`text-ink ${styles.supportChecklistTitle}`}>
                {nutritionWhenToSeek.listHeading}
              </h3>

              <ul className="mt-3 divide-y divide-[var(--color-border)]">
                {nutritionWhenToSeek.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 py-2.5 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-coral/15 text-terracotta-deep"
                    >
                      <Check className="size-3" strokeWidth={2.25} />
                    </span>
                    <span className="text-sm leading-[1.55] text-ink-soft">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-paper text-terracotta-deep"
                >
                  <HeartHandshake className="size-4" strokeWidth={1.75} />
                </span>
                <h3 className={`text-ink ${styles.careCardTitle}`}>
                  {nutritionWhenToSeek.specialisedTitle}
                </h3>
              </div>
              <div className="mt-3 space-y-2.5 text-sm leading-[1.62] text-ink-soft">
                {nutritionWhenToSeek.specialisedBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-coral/40 border-s-4 bg-white p-5 sm:p-6">
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-coral/15 text-terracotta-deep"
                >
                  <AlertCircle className="size-4" strokeWidth={1.75} />
                </span>
                <h3 className={`text-ink ${styles.careCardTitle}`}>
                  {nutritionWhenToSeek.urgentTitle}
                </h3>
              </div>

              <div className="mt-3 space-y-2 text-sm leading-[1.6] text-ink-soft">
                {nutritionWhenToSeek.urgentBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <p className="mt-4 border-t border-[var(--color-border)] pt-3.5 text-sm font-medium text-ink">
                {nutritionWhenToSeek.closingNote}
              </p>
            </div>
          </div>
        </div>
      </NutritionReveal>
    </section>
  );
}
