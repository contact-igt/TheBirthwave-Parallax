import Link from "next/link";
import { Activity, ArrowRight, Droplet, Footprints, HeartHandshake } from "@/components/ui/lucide";
import { postpartumUnderstanding } from "@/content/pages/postpartum-care";
import { PostpartumImage } from "./postpartum-care-image";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

const questionIcons = {
  bleeding: Droplet,
  physicalRecovery: Activity,
  activity: Footprints,
  emotionalSupport: HeartHandshake,
};

/**
 * Section 02 â€” Understanding Postpartum Recovery ("After Childbirth").
 */
export function PostpartumIntro() {
  return (
    <section
      id="postpartum-intro"
      aria-labelledby="postpartum-intro-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.introBackdrop}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.16fr_0.56fr] lg:items-start lg:gap-10">
          <div className="max-w-md">
            <p className="eyebrow">{postpartumUnderstanding.eyebrow}</p>
            <h2
              id="postpartum-intro-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.6vw,2.4rem)] leading-[1.12] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {postpartumUnderstanding.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {postpartumUnderstanding.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 space-y-1.5 border-l-2 border-terracotta pl-3.5 text-xs leading-[1.6] font-medium text-ink sm:text-sm">
              {postpartumUnderstanding.reassurance.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="mt-6">
              <Link href={postpartumUnderstanding.cta.href} className={`${styles.primaryBtn} max-w-full text-center leading-snug`}>
                <span className="min-w-0 text-balance">{postpartumUnderstanding.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
              {postpartumUnderstanding.questionsHeading}
            </h3>

            <dl className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {postpartumUnderstanding.questions.map((item) => {
                const Icon = questionIcons[item.icon];

                return (
                  <div key={item.question} className="py-3.5">
                    <dt className="flex items-start gap-2.5 font-display text-base leading-snug font-semibold text-ink">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-paper-dim/75 text-terracotta-deep"
                      >
                        <Icon className="size-3.5" strokeWidth={1.75} />
                      </span>
                      <span>{item.question}</span>
                    </dt>
                    <dd className="mt-1.5 pl-8.5 text-sm leading-[1.58] text-ink-soft">
                      {item.answer}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="mx-auto w-full max-w-[240px] lg:max-w-none">
            <PostpartumImage
              imageKey="understanding"
              corner="none"
              aspect="aspect-[3/4]"
              className={styles.archVertical}
              sizes="(max-width: 1023px) 240px, 240px"
            />
          </div>
        </div>
      </PostpartumReveal>
    </section>
  );
}
