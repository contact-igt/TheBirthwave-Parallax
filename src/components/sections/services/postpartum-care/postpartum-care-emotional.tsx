import Link from "next/link";
import { AlertCircle, ArrowRight } from "lucide-react";
import { postpartumEmotional } from "@/content/pages/postpartum-care";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 07 — Emotional Well-being After Childbirth ("How You Feel Matters").
 */
export function PostpartumEmotional() {
  return (
    <section
      id="postpartum-emotional"
      aria-labelledby="postpartum-emotional-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--pp-band-alt)] ${styles.sectionCompact}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-10">
          <div className="max-w-xl">
            <p className="eyebrow">{postpartumEmotional.eyebrow}</p>
            <h2
              id="postpartum-emotional-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {postpartumEmotional.heading}
            </h2>
          </div>

          <div className="space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {postpartumEmotional.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <h3 className="mt-8 font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
          {postpartumEmotional.cardsHeading}
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {postpartumEmotional.items.map((item) => (
            <article key={item.number} className={styles.careCard}>
              <div>
                <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep">
                  {item.number}
                </span>
                <h4 className="mt-2 font-display text-base font-semibold text-ink">
                  {item.title}
                </h4>
                <p className="mt-2 text-[0.8125rem] leading-[1.58] text-ink-soft">{item.body}</p>
              </div>
            </article>
          ))}

          <article className="flex flex-col justify-between rounded-2xl border border-coral/35 bg-white p-5">
            <div>
              <h4 className="font-display text-base font-semibold text-ink">
                {postpartumEmotional.reachOutTitle}
              </h4>
              <div className="mt-2 space-y-1.5 text-[0.8125rem] leading-[1.58] text-ink-soft">
                {postpartumEmotional.reachOutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <Link href={postpartumEmotional.cta.href} className={styles.primaryBtn}>
                <span>{postpartumEmotional.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </article>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-coral/40 bg-white px-5 py-4">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-terracotta-deep" />
          <p className="text-xs leading-[1.6] font-medium text-ink sm:text-sm">
            {postpartumEmotional.importantNote}
          </p>
        </div>
      </PostpartumReveal>
    </section>
  );
}
