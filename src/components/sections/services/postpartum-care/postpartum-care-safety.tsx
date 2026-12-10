import { AlertTriangle, CircleAlert, PhoneCall } from "@/components/ui/lucide";
import { postpartumSafety } from "@/content/pages/postpartum-care";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 08 — Knowing When to Seek Medical Help ("Your Safety Matters").
 */
export function PostpartumSafety() {
  return (
    <section
      id="postpartum-safety"
      aria-labelledby="postpartum-safety-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.safetyBackdrop}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="max-w-2xl">
          <p className="eyebrow">{postpartumSafety.eyebrow}</p>
          <h2
            id="postpartum-safety-heading"
            className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {postpartumSafety.heading}
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {postpartumSafety.intro}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-5 lg:grid lg:grid-cols-2">
          <article className={`${styles.safetyCard} min-w-0 rounded-2xl border border-coral/45 bg-white p-5 sm:p-6`}>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-coral/15 text-terracotta-deep sm:size-12"
              >
                <AlertTriangle className="size-6 sm:size-7" strokeWidth={1.75} />
              </span>
              <h3 className={styles.safetyCardTitle}>
                {postpartumSafety.emergencyHeading}
              </h3>
            </div>

            <ul className="mt-4 space-y-2.5">
              {postpartumSafety.emergencyPoints.map((point) => (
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
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep sm:size-12"
              >
                <PhoneCall className="size-6 sm:size-7" strokeWidth={1.75} />
              </span>
              <h3 className={styles.safetyCardTitle}>
                {postpartumSafety.promptHeading}
              </h3>
            </div>

            <ul className="mt-4 space-y-2.5">
              {postpartumSafety.promptPoints.map((point) => (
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

        <aside
          aria-labelledby="postpartum-safety-notes-heading"
          className={`${styles.safetyCard} mt-5 flex flex-col gap-4 rounded-2xl border border-coral/45 bg-white p-5 sm:p-6`}
        >
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-coral/15 text-terracotta-deep sm:size-12">
              <CircleAlert className="size-6 sm:size-7" strokeWidth={1.75} />
            </span>
            <h3 id="postpartum-safety-notes-heading" className={styles.safetyCardTitle}>
              Important safety notes
            </h3>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-[1.65] text-ink-soft marker:text-terracotta-deep sm:text-base">
            {postpartumSafety.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </aside>
      </PostpartumReveal>
    </section>
  );
}
