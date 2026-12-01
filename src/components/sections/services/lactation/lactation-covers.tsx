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
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] bg-[var(--lac-band-alt)] ${styles.sectionCompact}`}
    >
      <LactationReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-10">
          <div>
            <p className="eyebrow">{lactationCovers.eyebrow}</p>
            <h2
              id="lactation-covers-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.6rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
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
                      className="flex size-8 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
                    >
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-ink-soft/75">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-[1.0625rem] leading-snug font-semibold text-ink">
                    {item.title}
                  </h3>

                  <div className="mt-2 space-y-2 text-[0.8125rem] leading-[1.58] text-ink-soft">
                    {item.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 border-l-2 border-terracotta pl-3.5 text-xs leading-[1.6] font-medium text-ink-soft sm:text-sm">
          {lactationCovers.closingNote}
        </p>
      </LactationReveal>
    </section>
  );
}
