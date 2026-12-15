import { ClipboardList, Ear, MessageCircle, RefreshCw, Sprout } from "@/components/ui/lucide";
import { gynaecologyApproach } from "@/content/pages/gynaecology";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";

const STEP_ICONS = {
  ear: Ear,
  clipboard: ClipboardList,
  message: MessageCircle,
  sprout: Sprout,
  refresh: RefreshCw,
} as const;

/**
 * Section 06 — The Birthwave Approach ("How We Care").
 */
export function GynaecologyApproach() {
  return (
    <section
      id="gynaecology-approach"
      aria-labelledby="gynaecology-approach-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.approachBackdrop}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div className={styles.approachHeader}>
          <p className={`eyebrow ${styles.approachEyebrow}`}>{gynaecologyApproach.eyebrow}</p>
          <h2
            id="gynaecology-approach-heading"
            className={`mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink ${styles.approachHeading}`}
          >
            {gynaecologyApproach.heading}
          </h2>
          <div className={`mt-3 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem] ${styles.approachIntro}`}>
            {gynaecologyApproach.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <ol role="list" className={`mt-12 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 ${styles.approachTimeline}`}>
          {gynaecologyApproach.steps.map((step) => {
            const Icon = STEP_ICONS[step.icon];
            return (
              <li key={step.number} data-gynaecology-approach-step className={`${styles.approachItem} relative z-10 flex min-w-0 flex-col items-center text-center`}>
                <div className={`${styles.approachIcon} relative z-10 grid size-16 shrink-0 place-items-center rounded-full border border-[var(--color-border)] bg-paper-dim text-terracotta-deep lg:size-20`}>
                  <Icon aria-hidden="true" className="size-8 lg:size-10" strokeWidth={1.75} />
                  <span aria-hidden="true" className={`${styles.approachNumber} absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-terracotta-deep text-[0.625rem] font-semibold tabular-nums text-white`}>
                    {step.number}
                  </span>
                </div>

                <div className={`${styles.approachCard} -mt-7 w-full flex-1 rounded-2xl border border-[var(--color-border)] bg-white px-5 pt-10 pb-4 lg:-mt-9 lg:pt-12`}>
                  <p className={styles.approachStepLabel}>{step.title}</p>
                  <h3 className={`mt-2.5 text-balance font-display font-semibold text-ink ${styles.approachCardTitle}`}>
                    {step.summary}
                  </h3>
                  <span aria-hidden="true" className={styles.approachDivider} />
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className={`mt-10 text-xs font-medium text-ink-soft sm:text-sm ${styles.approachClosing}`}>
          {gynaecologyApproach.closingNote}
        </p>
      </GynaecologyReveal>
    </section>
  );
}
