import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { lactationSupply } from "@/content/pages/lactation";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

/**
 * Section 05 — Understanding Breast Milk Supply ("Milk Supply & Baby's Intake").
 */
export function LactationSupply() {
  return (
    <section
      id="lactation-supply"
      aria-labelledby="lactation-supply-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.supplyBackdrop}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[0.94fr_1.06fr] lg:items-start lg:gap-12">
          <div>
            <p className="eyebrow">{lactationSupply.eyebrow}</p>
            <h2
              id="lactation-supply-heading"
              className="mt-3 font-display leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationSupply.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {lactationSupply.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
              <h3 className={`font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                {lactationSupply.lowTitle}
              </h3>
              <div className="mt-2.5 space-y-2 text-sm leading-[1.6] text-ink-soft">
                {lactationSupply.lowBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[var(--color-border)] bg-paper p-5">
              <h3 className={`font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                {lactationSupply.quickFixTitle}
              </h3>
              <div className="mt-2 space-y-1.5 text-sm leading-[1.6] text-ink-soft">
                {lactationSupply.quickFixBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Link href={lactationSupply.cta.href} className={`${styles.primaryBtn} sm:w-auto`}>
                <span className="min-w-0 text-balance">{lactationSupply.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
            <h3 className={`font-body font-semibold text-sky-deep uppercase ${styles.subEyebrow}`}>
              {lactationSupply.assessedHeading}
            </h3>

            <ol className="mt-4 flex flex-col divide-y divide-[var(--color-border)]">
              {lactationSupply.assessedItems.map((item) => (
                <li
                  key={item.number}
                  className={`${styles.supplyAssessmentItem} flex items-start gap-3 py-3.5 first:pt-1 last:pb-1 sm:gap-4`}
                >
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full border border-sky/25 bg-[color-mix(in_srgb,var(--color-sky)_12%,var(--color-paper))] font-body text-xs font-bold tabular-nums text-sky-deep sm:size-9"
                  >
                    {item.number}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-display text-lg leading-snug font-semibold text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-[0.9375rem] leading-[1.6] text-ink-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </LactationReveal>
    </section>
  );
}
