import Link from "next/link";
import { ArrowRight, Check } from "@/components/ui/lucide";
import { postpartumDeliveryRecovery } from "@/content/pages/postpartum-care";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 04 — Vaginal & Caesarean Birth Recovery ("Every Birth. Individual Recovery.").
 */
export function PostpartumRecovery() {
  return (
    <section
      id="postpartum-recovery"
      aria-labelledby="postpartum-recovery-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact} ${styles.deliveryRecoveryBackdrop}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="max-w-2xl">
          <p className="eyebrow">{postpartumDeliveryRecovery.eyebrow}</p>
          <h2
            id="postpartum-recovery-heading"
            className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {postpartumDeliveryRecovery.heading}
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {postpartumDeliveryRecovery.intro}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {[postpartumDeliveryRecovery.vaginal, postpartumDeliveryRecovery.caesarean].map(
            (pathway) => (
              <article
                key={pathway.title}
                className={`${styles.recoveryCard} flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6`}
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {pathway.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{pathway.intro}</p>

                  <p className="mt-4 font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
                    {pathway.lead}
                  </p>

                  <ul className="mt-2.5 space-y-2">
                    {pathway.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
                        >
                          <Check className="size-3" strokeWidth={2.25} />
                        </span>
                        <span className="text-sm leading-[1.55] text-ink-soft">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-1.5 border-t border-[var(--color-border)] pt-4 text-xs leading-[1.6] font-medium text-ink sm:text-sm">
                  {pathway.closing.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </article>
            ),
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[var(--color-border)] bg-paper-dim/55 p-5 sm:p-6">
          <div className="max-w-2xl">
            <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
              {postpartumDeliveryRecovery.sharedTitle}
            </h3>
            <div className="mt-1.5 space-y-1 text-sm leading-[1.6] text-ink-soft">
              {postpartumDeliveryRecovery.sharedBody.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <Link
            href={postpartumDeliveryRecovery.cta.href}
            className={`${styles.primaryBtn} w-full text-center sm:w-auto`}
          >
            <span>{postpartumDeliveryRecovery.cta.label}</span>
            <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
          </Link>
        </div>
      </PostpartumReveal>
    </section>
  );
}
