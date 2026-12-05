import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Compass,
  Droplet,
  Flower2,
  Info,
  ShieldCheck,
  Sprout,
  Sun,
  UserCheck,
} from "lucide-react";
import { gynaecologyCareAreas } from "@/content/pages/gynaecology";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";

const CARE_ICONS = {
  droplet: Droplet,
  sprout: Sprout,
  activity: Activity,
  flower: Flower2,
  userHeart: UserCheck,
  sun: Sun,
  shield: ShieldCheck,
  compass: Compass,
} as const;

/**
 * Section 03 — Our Areas of Care ("What Your Care May Include").
 */
export function GynaecologyCovers() {
  return (
    <section
      id="gynaecology-care-areas"
      aria-labelledby="gynaecology-care-areas-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.careAreasBackdrop}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-10">
          <div>
            <p className="eyebrow">{gynaecologyCareAreas.eyebrow}</p>
            <h2
              id="gynaecology-care-areas-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.6rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {gynaecologyCareAreas.heading}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem] lg:justify-self-end">
            {gynaecologyCareAreas.intro}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {gynaecologyCareAreas.items.map((item) => {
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
                    <span
                      aria-hidden="true"
                      className="inline-grid h-7 min-w-10 shrink-0 place-items-center rounded-full border border-terracotta/30 bg-paper-dim px-2 font-body text-xs leading-none font-semibold tracking-wide text-terracotta-deep tabular-nums"
                    >
                      {item.number}
                    </span>
                  </div>

                  <h3 className={`mt-3.5 font-display font-semibold text-ink ${styles.careCardTitle}`}>
                    {item.title}
                  </h3>

                  <div className="mt-2 space-y-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {item.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {"relatedLink" in item && item.relatedLink ? (
                  <div className="mt-3.5 border-t border-[var(--color-border)] pt-2.5">
                    <Link
                      href={item.relatedLink.href}
                      className="group inline-flex min-h-10 items-center gap-1.5 font-body text-[0.6875rem] font-semibold tracking-wide text-terracotta-deep uppercase transition-colors hover:text-ink"
                    >
                      <span>{item.relatedLink.label}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>

        <p className={`mt-6 max-w-2xl ${styles.guidanceNote}`}>
          <Info aria-hidden="true" />
          <span>{gynaecologyCareAreas.supportingNote}</span>
        </p>
      </GynaecologyReveal>
    </section>
  );
}
