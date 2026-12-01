import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--lac-band-sky)] ${styles.sectionCompact}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-start lg:gap-12">
          <div>
            <p className="eyebrow">{lactationSupply.eyebrow}</p>
            <h2
              id="lactation-supply-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationSupply.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {lactationSupply.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
              <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                {lactationSupply.lowTitle}
              </h3>
              <div className="mt-2.5 space-y-2 text-sm leading-[1.6] text-ink-soft">
                {lactationSupply.lowBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[var(--color-border)] bg-paper p-5">
              <h3 className="font-display text-base font-semibold text-ink">
                {lactationSupply.quickFixTitle}
              </h3>
              <div className="mt-2 space-y-1.5 text-sm leading-[1.6] text-ink-soft">
                {lactationSupply.quickFixBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Link href={lactationSupply.cta.href} className={styles.primaryBtn}>
                <span>{lactationSupply.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
            <h3 className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-sky-deep uppercase">
              {lactationSupply.assessedHeading}
            </h3>

            <ol className="mt-4 divide-y divide-[var(--color-border)]">
              {lactationSupply.assessedItems.map((item) => (
                <li
                  key={item.number}
                  className="grid gap-1.5 py-3.5 first:pt-1 last:pb-1 sm:grid-cols-[2.5rem_1fr] sm:gap-3"
                >
                  <span className="font-body text-xs font-semibold tracking-wider text-sky-deep sm:pt-1">
                    {item.number}
                  </span>
                  <div>
                    <h4 className="font-display text-base font-semibold text-ink">{item.title}</h4>
                    <p className="mt-1 text-sm leading-[1.58] text-ink-soft">{item.body}</p>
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
