import {
  Activity,
  Baby,
  CloudSun,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Utensils,
} from "@/components/ui/lucide";
import { postpartumCovers } from "@/content/pages/postpartum-care";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

const CARE_ICONS = {
  stethoscope: Stethoscope,
  heartPulse: HeartPulse,
  shield: ShieldCheck,
  activity: Activity,
  baby: Baby,
  cloudSun: CloudSun,
  utensils: Utensils,
  sparkles: Sparkles,
} as const;

/**
 * Section 03 — What Postpartum Care May Include ("Care For The Weeks And Months After Birth").
 */
export function PostpartumCovers() {
  return (
    <section
      id="postpartum-covers"
      aria-labelledby="postpartum-covers-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.careAreasBackdrop}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-10">
          <div>
            <p className="eyebrow">{postpartumCovers.eyebrow}</p>
            <h2
              id="postpartum-covers-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.6rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {postpartumCovers.heading}
            </h2>
          </div>

          <div className="max-w-xl space-y-1.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem] lg:justify-self-end">
            {postpartumCovers.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {postpartumCovers.items.map((item) => {
            const Icon = CARE_ICONS[item.icon];
            return (
              <article
                key={item.number}
                className={`${styles.careCard} ${styles.careCardReveal}`}
                style={{ "--card-index": Number(item.number) - 1 } as React.CSSProperties}
              >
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

        <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep">
              <ShieldCheck className="size-[1.125rem]" strokeWidth={1.75} />
            </span>
            <p className="font-display text-base leading-snug font-semibold text-ink">
              {postpartumCovers.closingTitle}
            </p>
          </div>
          <p className="mt-1 text-sm leading-[1.6] text-ink-soft sm:mt-0">
            {postpartumCovers.closingBody}
          </p>
        </div>
      </PostpartumReveal>
    </section>
  );
}
