import Image from "next/image";
import { Clock } from "@/components/ui/lucide";
import { lactationTimeline } from "@/content/pages/lactation";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

const stageImages: Record<string, string> = {
  "01": "/images/services/lactation-timeline-pregnancy.webp",
  "02": "/images/services/lactation-timeline-first-days.webp",
  "03": "/images/services/lactation-timeline-first-weeks.webp",
  "04": "/images/services/lactation-timeline-baby-grows.webp",
};

/**
 * Section 08 — Before & After Your Baby Arrives ("Support As Your Needs Change").
 */
export function LactationTimeline() {
  return (
    <section
      id="lactation-timeline"
      aria-labelledby="lactation-timeline-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.timelineBackdrop}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-10">
          <div className="max-w-xl">
            <p className="eyebrow">{lactationTimeline.eyebrow}</p>
            <h2
              id="lactation-timeline-heading"
              className="mt-3 font-display leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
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
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 min-w-10 shrink-0 items-center justify-center rounded-full border border-terracotta-deep/20 bg-paper-dim px-2.5 font-body text-xs leading-none font-bold tabular-nums text-terracotta-deep"
                  >
                    {item.number}
                  </span>
                </div>

                <div className="mt-4 flex justify-center">
                  <Image
                    src={stageImages[item.number]}
                    alt=""
                    width={320}
                    height={320}
                    sizes="(min-width: 1024px) 128px, 112px"
                    className="size-28 rounded-[44%] object-contain mix-blend-multiply lg:size-32"
                  />
                </div>

                <h3 className={`mt-3.5 font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                  {item.subtitle}
                </h3>

                <div className="mt-2 space-y-2 text-sm leading-[1.58] text-ink-soft">
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[var(--color-border)] border-l-4 border-l-terracotta bg-white p-5 shadow-[0_10px_24px_-22px_rgba(36,26,23,0.22)] sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
            >
              <Clock className="size-[1.125rem]" strokeWidth={1.75} />
            </span>
            <h3 className={`font-display font-semibold text-ink ${styles.coverCardTitle}`}>
              {lactationTimeline.closingTitle}
            </h3>
          </div>
          <p className="mt-2 text-sm leading-[1.6] text-ink-soft sm:mt-0">
            {lactationTimeline.closingBody}
          </p>
        </div>
      </LactationReveal>
    </section>
  );
}
