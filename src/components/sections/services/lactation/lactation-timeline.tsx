import { lactationTimeline } from "@/content/pages/lactation";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

/**
 * Section 08 — Before & After Your Baby Arrives ("Support As Your Needs Change").
 */
export function LactationTimeline() {
  return (
    <section
      id="lactation-timeline"
      aria-labelledby="lactation-timeline-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-10">
          <div className="max-w-xl">
            <p className="eyebrow">{lactationTimeline.eyebrow}</p>
            <h2
              id="lactation-timeline-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationTimeline.heading}
            </h2>
          </div>

          <div className="space-y-1.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {lactationTimeline.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lactationTimeline.stages.map((item) => (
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

                <div className="mt-2 space-y-2 text-[0.8125rem] leading-[1.58] text-ink-soft">
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-paper-dim/55 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <h3 className="font-display text-base font-semibold text-ink">
            {lactationTimeline.closingTitle}
          </h3>
          <p className="mt-1 text-sm leading-[1.6] text-ink-soft sm:mt-0">
            {lactationTimeline.closingBody}
          </p>
        </div>
      </LactationReveal>
    </section>
  );
}
