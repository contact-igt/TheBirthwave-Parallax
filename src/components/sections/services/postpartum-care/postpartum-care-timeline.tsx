import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { postpartumTimeline } from "@/content/pages/postpartum-care";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 09 — Recovery Through the Postpartum Period ("Care As Your Needs Change").
 */
export function PostpartumTimeline() {
  return (
    <section
      id="postpartum-timeline"
      aria-labelledby="postpartum-timeline-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-10">
          <div className="max-w-xl">
            <p className="eyebrow">{postpartumTimeline.eyebrow}</p>
            <h2
              id="postpartum-timeline-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {postpartumTimeline.heading}
            </h2>
          </div>

          <div className="space-y-1.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {postpartumTimeline.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {postpartumTimeline.phases.map((phase) => (
            <article key={phase.number} className={styles.careCard}>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
                    {phase.stage}
                  </span>
                  <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-ink-soft/75">
                    {phase.number}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-base leading-snug font-semibold text-ink">
                  {phase.subtitle}
                </h3>

                <div className="mt-2 space-y-2 text-[0.8125rem] leading-[1.58] text-ink-soft">
                  {phase.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[var(--color-border)] bg-paper-dim/55 p-5 sm:p-6">
          <div className="max-w-2xl">
            <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
              {postpartumTimeline.individualTitle}
            </h3>
            <p className="mt-1.5 text-sm leading-[1.6] text-ink-soft">
              {postpartumTimeline.individualBody}
            </p>
          </div>

          <Link href={postpartumTimeline.cta.href} className={styles.primaryBtn}>
            <span>{postpartumTimeline.cta.label}</span>
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </PostpartumReveal>
    </section>
  );
}
