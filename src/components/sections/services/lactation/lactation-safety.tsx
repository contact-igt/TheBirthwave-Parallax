import { AlertCircle, AlertTriangle, PhoneCall } from "@/components/ui/lucide";
import { lactationSafety } from "@/content/pages/lactation";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

/**
 * Section 11 — When to Seek Medical Attention ("Knowing When More Help Is Needed").
 */
export function LactationSafety() {
  return (
    <section
      id="lactation-safety"
      aria-labelledby="lactation-safety-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.safetyBackdrop}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="max-w-2xl">
          <p className="eyebrow">{lactationSafety.eyebrow}</p>
          <h2
            id="lactation-safety-heading"
            className="mt-3 font-display leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {lactationSafety.heading}
          </h2>
          <div className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {lactationSafety.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article className={`${styles.safetyCard} min-w-0 rounded-2xl border border-coral/45 bg-white p-5 sm:p-6`}>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-coral/15 text-terracotta-deep"
              >
                <AlertTriangle className="size-4" strokeWidth={1.75} />
              </span>
              <h3 className={`font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                {lactationSafety.babyHeading}
              </h3>
            </div>

            <ul className="mt-4 space-y-2.5">
              {lactationSafety.babyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-[1.58] text-ink-soft">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-coral"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className={`${styles.safetyCard} min-w-0 rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6`}>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
              >
                <PhoneCall className="size-4" strokeWidth={1.75} />
              </span>
              <h3 className={`font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                {lactationSafety.motherHeading}
              </h3>
            </div>

            <ul className="mt-4 space-y-2.5">
              {lactationSafety.motherPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-[1.58] text-ink-soft">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta-deep"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <div className={`${styles.safetyCard} flex flex-col items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[0_10px_24px_-22px_rgba(36,26,23,0.22)] sm:flex-row sm:items-start sm:gap-3.5`}>
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
            >
              <AlertCircle className="size-[1.125rem]" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className={`font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                {lactationSafety.uncertainTitle}
              </h3>
              <div className="mt-1.5 space-y-1 text-sm leading-[1.58] text-ink-soft">
                {lactationSafety.uncertainBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <div className={`${styles.safetyCard} flex flex-col items-start gap-3 rounded-2xl border border-coral/45 border-l-4 border-l-coral bg-white p-5 shadow-[0_10px_24px_-22px_rgba(36,26,23,0.22)] sm:flex-row sm:items-center sm:gap-3.5`}>
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-coral/15 text-terracotta-deep"
            >
              <AlertTriangle className="size-[1.125rem]" strokeWidth={1.75} />
            </span>
            <div className="space-y-1.5 text-sm leading-[1.6] font-medium text-ink">
              {lactationSafety.closingNotes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </div>
        </div>
      </LactationReveal>
    </section>
  );
}
