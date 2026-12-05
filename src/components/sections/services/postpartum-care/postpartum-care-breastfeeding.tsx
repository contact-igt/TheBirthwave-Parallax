import Link from "next/link";
import { Activity, ArrowRight, Baby, HeartPulse, Milk, Move } from "@/components/ui/lucide";
import { postpartumBreastfeeding } from "@/content/pages/postpartum-care";
import { PostpartumImage } from "./postpartum-care-image";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

const concernIcons = {
  "Latching & Positioning": Move,
  "Breastfeeding Pain": Activity,
  "Milk-Supply Concerns": Milk,
  "Feeding After a C-section": HeartPulse,
  "Feeding & Newborn Health": Baby,
} as const;

/**
 * Section 06 — Breastfeeding & Early Parenting Support ("Feeding Your Baby").
 */
export function PostpartumBreastfeeding() {
  return (
    <section
      id="postpartum-breastfeeding"
      aria-labelledby="postpartum-breastfeeding-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.feedingBackdrop}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
          <div>
            <p className="eyebrow">{postpartumBreastfeeding.eyebrow}</p>
            <h2
              id="postpartum-breastfeeding-heading"
              className={`mt-3 ${styles.feedingHeading}`}
            >
              {postpartumBreastfeeding.heading}
            </h2>

            <div className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {postpartumBreastfeeding.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className={`mt-6 ${styles.feedingListHeading}`}>
              {postpartumBreastfeeding.listHeading}
            </h3>

            <dl className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {postpartumBreastfeeding.concerns.map((item) => {
                const Icon = concernIcons[item.title];

                return (
                  <div key={item.title} className="grid items-start gap-1 py-3 sm:grid-cols-[12.5rem_minmax(0,1fr)] sm:gap-5">
                    <dt className="flex items-start gap-2.5 font-body text-sm leading-[1.58] font-semibold text-ink">
                      <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-paper-dim text-terracotta-deep">
                        <Icon className="size-4" />
                      </span>
                      <span className="pt-0.5">{item.title}</span>
                    </dt>
                    <dd className="ps-[2.375rem] text-sm leading-[1.58] text-ink-soft sm:ps-0 sm:pt-0.5">{item.body}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="flex flex-col gap-5">
            <PostpartumImage
              imageKey="breastfeeding"
              corner="tr"
              aspect="aspect-[16/10]"
              sizes="(max-width: 1023px) 92vw, 44vw"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-paper-dim/55 p-5 sm:p-6">
              <PostpartumImage
                imageKey="feedingSupport"
                corner="none"
                aspect="aspect-[4/3]"
                className="float-right mb-3 ml-4 w-24 rounded-xl sm:ml-5 sm:w-32"
                sizes="(min-width: 640px) 128px, 96px"
              />
              <h3 className={styles.feedingSupportHeading}>
                {postpartumBreastfeeding.supportTitle}
              </h3>
              <div className="mt-2.5 space-y-2 text-sm leading-[1.62] text-ink-soft">
                {postpartumBreastfeeding.supportParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="clear-both pt-5">
                <div className="border-t border-[var(--color-border)] pt-4">
                  <Link
                    href={postpartumBreastfeeding.cta.href}
                    className={`${styles.primaryBtn} w-full max-w-full text-center leading-snug sm:w-auto`}
                  >
                    <span className="min-w-0 text-balance">{postpartumBreastfeeding.cta.label}</span>
                    <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PostpartumReveal>
    </section>
  );
}
