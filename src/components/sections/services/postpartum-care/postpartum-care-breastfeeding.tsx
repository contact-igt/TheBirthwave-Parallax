import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { postpartumBreastfeeding } from "@/content/pages/postpartum-care";
import { PostpartumImage } from "./postpartum-care-image";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 06 — Breastfeeding & Early Parenting Support ("Feeding Your Baby").
 */
export function PostpartumBreastfeeding() {
  return (
    <section
      id="postpartum-breastfeeding"
      aria-labelledby="postpartum-breastfeeding-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-paper ${styles.sectionCompact}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
          <div>
            <p className="eyebrow">{postpartumBreastfeeding.eyebrow}</p>
            <h2
              id="postpartum-breastfeeding-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {postpartumBreastfeeding.heading}
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {postpartumBreastfeeding.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-6 font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
              {postpartumBreastfeeding.listHeading}
            </h3>

            <dl className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {postpartumBreastfeeding.concerns.map((item) => (
                <div key={item.title} className="grid gap-1 py-3 sm:grid-cols-[12.5rem_1fr] sm:gap-5">
                  <dt className="font-body text-sm font-semibold text-ink">{item.title}</dt>
                  <dd className="text-sm leading-[1.58] text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-5">
            <PostpartumImage
              imageKey="breastfeeding"
              corner="tr"
              aspect="aspect-[16/10]"
              sizes="(max-width: 1023px) 92vw, 480px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-paper-dim/55 p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-ink">
                {postpartumBreastfeeding.supportTitle}
              </h3>
              <div className="mt-2.5 space-y-2 text-sm leading-[1.62] text-ink-soft">
                {postpartumBreastfeeding.supportParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                <Link href={postpartumBreastfeeding.cta.href} className={styles.primaryBtn}>
                  <span>{postpartumBreastfeeding.cta.label}</span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </PostpartumReveal>
    </section>
  );
}
