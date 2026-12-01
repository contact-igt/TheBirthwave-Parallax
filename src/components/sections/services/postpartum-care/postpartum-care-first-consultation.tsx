import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { postpartumFirstConsultation } from "@/content/pages/postpartum-care";
import { PostpartumImage } from "./postpartum-care-image";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 10 — Your First Postnatal Consultation ("Start With Your Questions").
 */
export function PostpartumFirstConsultation() {
  return (
    <section
      id="postpartum-first-consultation"
      aria-labelledby="postpartum-first-consultation-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--pp-band-alt)] ${styles.sectionCompact}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-5">
            <PostpartumImage
              imageKey="firstConsultation"
              corner="tl"
              aspect="aspect-[16/11]"
              sizes="(max-width: 1023px) 92vw, 440px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
              <h3 className="font-display text-base font-semibold text-ink">
                {postpartumFirstConsultation.bringTitle}
              </h3>
              <ul className="mt-3 space-y-2">
                {postpartumFirstConsultation.bringItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.55] text-ink-soft">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
                    >
                      <Check className="size-3" strokeWidth={2.25} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-[var(--color-border)] pt-3 text-xs font-medium text-ink-soft sm:text-sm">
                {postpartumFirstConsultation.bringNote}
              </p>
            </div>
          </div>

          <div className="max-w-2xl">
            <p className="eyebrow">{postpartumFirstConsultation.eyebrow}</p>
            <h2
              id="postpartum-first-consultation-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {postpartumFirstConsultation.heading}
            </h2>

            <p className="mt-3 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {postpartumFirstConsultation.intro}
            </p>

            <ol className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {postpartumFirstConsultation.steps.map((step) => (
                <li key={step.number} className="grid gap-1.5 py-3.5 sm:grid-cols-[4.75rem_1fr] sm:gap-3">
                  <span className="font-body text-[0.6875rem] font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase sm:pt-1">
                    Step {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-[1.58] text-ink-soft">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6">
              <Link href={postpartumFirstConsultation.cta.href} className={styles.primaryBtn}>
                <span>{postpartumFirstConsultation.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </PostpartumReveal>
    </section>
  );
}
