import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { postpartumTimeline } from "@/content/pages/postpartum-care";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

const phaseImages: Record<string, string> = {
  "01": "/images/services/postpartum-timeline-first-days.webp",
  "02": "/images/services/postpartum-timeline-first-weeks.webp",
  "03": "/images/services/postpartum-timeline-six-week-review.webp",
  "04": "/images/services/postpartum-timeline-following-months.webp",
};

/**
 * Section 09 — Recovery Through the Postpartum Period ("Care As Your Needs Change").
 */
export function PostpartumTimeline() {
  return (
    <section
      id="postpartum-timeline"
      aria-labelledby="postpartum-timeline-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.timelineBackdrop}`}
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
                <div className="relative mb-4 h-28 overflow-hidden rounded-xl bg-paper-dim">
                  <Image
                    src={phaseImages[phase.number]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 90vw"
                    className="object-cover object-top"
                  />
                </div>

                <p className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
                  {phase.stage}
                </p>

                <h3 className={`mt-2.5 text-card-title ${styles.timelineCardTitle}`}>
                  {phase.subtitle}
                </h3>

                <div className="mt-2 space-y-2 text-sm leading-[1.6] text-ink-soft">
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
            <h3 className="text-card-title">
              {postpartumTimeline.individualTitle}
            </h3>
            <p className="mt-1.5 text-sm leading-[1.6] text-ink-soft">
              {postpartumTimeline.individualBody}
            </p>
          </div>

          <Link href={postpartumTimeline.cta.href} className={`${styles.primaryBtn} w-full max-w-full text-center leading-snug sm:w-auto`}>
            <span className="min-w-0 text-balance">{postpartumTimeline.cta.label}</span>
            <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
          </Link>
        </div>
      </PostpartumReveal>
    </section>
  );
}
