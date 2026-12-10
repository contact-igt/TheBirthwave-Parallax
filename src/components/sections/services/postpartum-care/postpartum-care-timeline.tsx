import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { postpartumTimeline } from "@/content/pages/postpartum-care";
import firstDays from "../../../../../public/images/services/postpartum-timeline-first-days-illustration.webp";
import firstWeeks from "../../../../../public/images/services/postpartum-timeline-first-weeks-illustration.webp";
import followingMonths from "../../../../../public/images/services/postpartum-timeline-following-months-illustration.webp";
import sixWeekReview from "../../../../../public/images/services/postpartum-timeline-six-week-review-illustration.webp";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

const phaseImages = {
  "01": firstDays,
  "02": firstWeeks,
  "03": sixWeekReview,
  "04": followingMonths,
} as const;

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
            <article key={phase.number} className={`${styles.timelineCard} flex min-w-0 flex-col gap-4 rounded-3xl border border-terracotta/35 bg-white p-4 shadow-sm lg:p-5`}>
              <div className="relative flex justify-center">
                <span aria-hidden="true" className="absolute start-0 top-0 grid size-9 place-items-center rounded-full bg-terracotta-deep text-sm font-semibold tabular-nums text-white">
                  {phase.number}
                </span>
                <Image
                  src={phaseImages[phase.number]}
                  alt=""
                  sizes="(min-width: 1024px) 128px, 112px"
                  className="size-28 object-contain mix-blend-multiply lg:size-32"
                />
              </div>
              <div>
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
