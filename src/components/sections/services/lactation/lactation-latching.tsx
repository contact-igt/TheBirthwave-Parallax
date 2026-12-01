import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { lactationLatching } from "@/content/pages/lactation";
import { LactationImage } from "./lactation-image";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

/**
 * Section 04 — Latching & Comfortable Feeding ("The Early Feeding Experience").
 */
export function LactationLatching() {
  return (
    <section
      id="lactation-latching"
      aria-labelledby="lactation-latching-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-start lg:gap-12">
          <div>
            <p className="eyebrow">{lactationLatching.eyebrow}</p>
            <h2
              id="lactation-latching-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationLatching.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {lactationLatching.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-6 font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
              {lactationLatching.assessedHeading}
            </h3>

            <dl className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {lactationLatching.assessedItems.map((item) => (
                <div key={item.title} className="grid gap-1 py-3 sm:grid-cols-[11.5rem_1fr] sm:gap-5">
                  <dt className="font-body text-sm font-semibold text-ink">{item.title}</dt>
                  <dd className="text-sm leading-[1.58] text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 border-l-2 border-terracotta pl-3.5 text-xs leading-[1.6] font-medium text-ink sm:text-sm">
              {lactationLatching.closingNote}
            </p>

            <div className="mt-6">
              <Link href={lactationLatching.cta.href} className={styles.primaryBtn}>
                <span>{lactationLatching.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <LactationImage
              imageKey="latching"
              corner="tr"
              aspect="aspect-[16/10]"
              sizes="(max-width: 1023px) 92vw, 480px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
              <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                {lactationLatching.findingTitle}
              </h3>
              <div className="mt-2 space-y-2 text-sm leading-[1.6] text-ink-soft">
                {lactationLatching.findingBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-paper-dim/55 p-5 sm:p-6">
              <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                {lactationLatching.difficultTitle}
              </h3>
              <div className="mt-2 space-y-2 text-sm leading-[1.6] text-ink-soft">
                {lactationLatching.difficultBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </LactationReveal>
    </section>
  );
}
