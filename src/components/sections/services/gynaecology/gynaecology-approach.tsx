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
        <div className="max-w-2xl">
          <p className="eyebrow">{gynaecologyApproach.eyebrow}</p>
          <h2
            id="gynaecology-approach-heading"
            className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {gynaecologyApproach.heading}
          </h2>
          <div className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {gynaecologyApproach.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <ol role="list" className={`mt-9 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-5 ${styles.approachTimeline}`}>
          {gynaecologyApproach.steps.map((step) => {
            const Icon = STEP_ICONS[step.icon];
            return (
              <li key={step.number} className="relative z-10 flex min-w-0 flex-col items-center text-center">
                <div className="relative z-10 grid size-16 shrink-0 place-items-center rounded-full border border-[var(--color-border)] bg-paper-dim text-terracotta-deep lg:size-20">
                  <Icon aria-hidden="true" className="size-8 lg:size-10" strokeWidth={1.75} />
                  <span aria-hidden="true" className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-terracotta-deep text-[0.625rem] font-semibold tabular-nums text-white">
                    {step.number}
                  </span>
                </div>

                <div className="-mt-8 w-full flex-1 rounded-2xl border border-[var(--color-border)] bg-white px-3.5 pt-11 pb-5 shadow-sm lg:-mt-10 lg:pt-13">
                  <p className="text-xs font-semibold tracking-wide text-terracotta-deep">{step.title}</p>
                  <h3 className={`mt-1.5 text-balance font-display font-semibold text-ink ${styles.approachCardTitle}`}>
                    {step.summary}
                  </h3>
                  <p className="mt-2 border-t border-[var(--color-border)] pt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-8 border-t border-[var(--color-border)] pt-5 text-xs font-medium text-ink-soft sm:text-sm lg:text-center">
          {gynaecologyApproach.closingNote}
        </p>
      </GynaecologyReveal>
    </section>
  );
}
