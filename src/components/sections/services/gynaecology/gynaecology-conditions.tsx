import { Check } from "@/components/ui/lucide";
import { gynaecologyConditions } from "@/content/pages/gynaecology";
import { GynaecologyImage } from "./gynaecology-image";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";

/**
 * Section 05 — Gynaecological Conditions & Procedures.
 */
export function GynaecologyConditions() {
  return (
    <section
      id="gynaecology-conditions"
      aria-labelledby="gynaecology-conditions-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.conditionsBackdrop}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-12">
          <div className="max-w-xl">
            <p className="eyebrow">{gynaecologyConditions.eyebrow}</p>
            <h2
              id="gynaecology-conditions-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {gynaecologyConditions.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {gynaecologyConditions.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className={`mt-6 font-display font-semibold text-ink ${styles.explanationHeading}`}>
              {gynaecologyConditions.explainHeading}
            </h3>

            <ul role="list" className="mt-3 divide-y divide-[var(--color-border)]">
              {gynaecologyConditions.explainPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 py-2.5">
                  <span
                    aria-hidden="true"
                    className="grid size-6 shrink-0 place-items-center rounded-full bg-paper text-sky-deep"
                  >
                    <Check className="size-3" strokeWidth={2.25} />
                  </span>
                  <span className="text-[0.9375rem] leading-relaxed text-ink-soft">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
              <h3 className={`font-display font-semibold text-ink ${styles.consultationCardTitle}`}>
                {gynaecologyConditions.laparoscopyTitle}
              </h3>
              <div className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                {gynaecologyConditions.laparoscopyParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-5 rounded-lg border-l-2 border-terracotta bg-paper px-4 py-3 text-[0.9375rem] font-medium leading-relaxed text-ink">
                {gynaecologyConditions.closingNote}
              </p>
            </div>

            <GynaecologyImage
              imageKey="conditions"
              corner="br"
              aspect="aspect-[16/9]"
              sizes="(max-width: 1023px) 92vw, 500px"
            />
          </div>
        </div>
      </GynaecologyReveal>
    </section>
  );
}
