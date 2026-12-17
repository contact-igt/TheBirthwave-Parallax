import { ArrowRight } from "@/components/ui/lucide";
import { gynaecologyHormonalHealth } from "@/content/pages/gynaecology";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";

/**
 * Section 04 — Focus on Hormonal Health (PCOS / PMOS & Metabolic Wellness).
 */
export function GynaecologyHormonalHealth() {
  return (
    <section
      id="gynaecology-hormonal-health"
      aria-labelledby="gynaecology-hormonal-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.hormonalBackdrop}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
          <div className="max-w-lg">
            <p className="eyebrow">{gynaecologyHormonalHealth.eyebrow}</p>
            <h2
              id="gynaecology-hormonal-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {gynaecologyHormonalHealth.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {gynaecologyHormonalHealth.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-paper-dim/55 p-5">
              <p className="font-display text-base font-semibold text-ink">
                {gynaecologyHormonalHealth.closingTitle}
              </p>
              <p className="mt-1.5 text-sm leading-[1.6] text-ink-soft">
                {gynaecologyHormonalHealth.closingBody}
              </p>
            </div>

            <div className="mt-6">
              <a href={gynaecologyHormonalHealth.cta.href} className={styles.primaryBtn}>
                <span>{gynaecologyHormonalHealth.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
            <h3 className={`font-display font-semibold text-ink ${styles.consultationCardTitle}`}>
              {gynaecologyHormonalHealth.exploreHeading}
            </h3>

            <ol role="list" className="mt-4 divide-y divide-[var(--color-border)]">
              {gynaecologyHormonalHealth.exploreItems.map((item) => (
                <li
                  key={item.number}
                  className={`${styles.hormonalExploreItem} grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 py-3.5 first:pt-1 last:pb-1 sm:grid-cols-[2.25rem_minmax(0,1fr)] sm:gap-4`}
                >
                  <span aria-hidden="true" className={`${styles.hormonalExploreNumber} grid size-8 place-items-center rounded-full bg-paper-dim font-body text-xs font-semibold tabular-nums text-terracotta-deep sm:size-9`}>
                    {item.number}
                  </span>
                  <div>
                    <h4 className={`${styles.hormonalExploreTitle} font-display text-base font-semibold text-ink`}>{item.title}</h4>
                    <p className="mt-1 text-sm leading-[1.58] text-ink-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </GynaecologyReveal>
    </section>
  );
}
