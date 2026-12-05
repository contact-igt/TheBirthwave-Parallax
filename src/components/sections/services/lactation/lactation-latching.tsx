import Link from "next/link";
import { ArrowRight, Baby, Droplet, HeartPulse, Move, ShieldCheck } from "@/components/ui/lucide";
import { lactationLatching } from "@/content/pages/lactation";
import { LactationImage } from "./lactation-image";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

const ASSESSED_ICONS = {
  move: Move,
  baby: Baby,
  droplet: Droplet,
  heartPulse: HeartPulse,
} as const;

/**
 * Section 04 — Latching & Comfortable Feeding ("The Early Feeding Experience").
 */
export function LactationLatching() {
  return (
    <section
      id="lactation-latching"
      aria-labelledby="lactation-latching-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.latchingBackdrop}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-start lg:gap-12">
          <div>
            <p className="eyebrow">{lactationLatching.eyebrow}</p>
            <h2
              id="lactation-latching-heading"
              className="mt-3 font-display leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationLatching.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {lactationLatching.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className={`mt-6 ${styles.latchingListHeading}`}>
              {lactationLatching.assessedHeading}
            </h3>

            <dl className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {lactationLatching.assessedItems.map((item) => {
                const Icon = ASSESSED_ICONS[item.icon];

                return (
                  <div
                    key={item.title}
                    className="grid items-start gap-1.5 py-3.5 sm:grid-cols-[13.5rem_minmax(0,1fr)] sm:gap-5"
                  >
                    <dt className="flex items-start gap-2.5 font-body text-base leading-snug font-semibold text-ink">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
                      >
                        <Icon className="size-4" strokeWidth={1.75} />
                      </span>
                      <span className="pt-0.5">{item.title}</span>
                    </dt>
                    <dd className="ps-[2.375rem] text-[0.9375rem] leading-[1.6] text-ink-soft sm:ps-0 sm:pt-0.5">
                      {item.body}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[var(--color-border)] border-l-4 border-l-terracotta bg-white p-4 shadow-[0_10px_24px_-22px_rgba(36,26,23,0.22)] sm:items-center">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
              >
                <ShieldCheck className="size-4" strokeWidth={1.75} />
              </span>
              <p className="max-w-none font-body text-sm leading-[1.6] font-medium text-ink">
                {lactationLatching.closingNote}
              </p>
            </div>

            <div className="mt-6">
              <Link href={lactationLatching.cta.href} className={`${styles.primaryBtn} sm:w-auto`}>
                <span className="min-w-0 text-balance">{lactationLatching.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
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
              <h3 className={`font-semibold text-ink ${styles.latchingCardTitle}`}>
                {lactationLatching.findingTitle}
              </h3>
              <div className="mt-2 space-y-2 text-sm leading-[1.6] text-ink-soft">
                {lactationLatching.findingBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-paper-dim/55 p-5 sm:p-6">
              <h3 className={`font-semibold text-ink ${styles.latchingCardTitle}`}>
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
