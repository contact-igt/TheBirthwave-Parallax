import {
  Baby,
  Briefcase,
  Clock,
  Droplet,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Sprout,
} from "lucide-react";
import { lactationCovers } from "@/content/pages/lactation";
import { LactationReveal } from "./lactation-reveal";
import styles from "./lactation-page.module.css";

const CARE_ICONS = {
  baby: Baby,
  heartPulse: HeartPulse,
  droplet: Droplet,
  sparkles: Sparkles,
  shield: ShieldCheck,
  clock: Clock,
  briefcase: Briefcase,
  sprout: Sprout,
} as const;

/**
 * Section 03 — Areas of Lactation & Breastfeeding Support ("How We Can Help").
 */
export function LactationCovers() {
  return (
    <section
      id="lactation-covers"
      aria-labelledby="lactation-covers-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.careAreasBackdrop}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-10">
          <div>
            <p className="eyebrow">{lactationCovers.eyebrow}</p>
            <h2
              id="lactation-covers-heading"
              className="mt-3 font-display leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationCovers.heading}
            </h2>
          </div>

          <div className="max-w-xl space-y-1.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem] lg:justify-self-end">
            {lactationCovers.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {lactationCovers.items.map((item) => {
            const Icon = CARE_ICONS[item.icon];
            return (
              <article key={item.number} className={styles.careCard}>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="flex size-9 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
                    >
                      <Icon className="size-[1.125rem]" strokeWidth={1.75} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-7 min-w-10 shrink-0 items-center justify-center rounded-full border border-terracotta-deep/20 bg-paper-dim px-2.5 font-body text-xs leading-none font-bold tabular-nums text-terracotta-deep"
                    >
                      {item.number}
                    </span>
                  </div>

                  <h3 className={`mt-3.5 font-display font-semibold text-ink ${styles.coverCardTitle}`}>
                    {item.title}
                  </h3>

                  <div className="mt-2 space-y-2 text-sm leading-[1.58] text-ink-soft">
                    {item.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[var(--color-border)] border-l-4 border-l-terracotta bg-white p-4 shadow-[0_10px_24px_-22px_rgba(36,26,23,0.22)] sm:items-center sm:px-5 sm:py-4">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
          >
            <ShieldCheck className="size-[1.125rem]" strokeWidth={1.75} />
          </span>
          <p className="max-w-none font-body text-sm leading-[1.6] font-medium text-ink sm:text-[0.9375rem]">
            {lactationCovers.closingNote}
          </p>
        </div>
      </LactationReveal>
    </section>
  );
}
