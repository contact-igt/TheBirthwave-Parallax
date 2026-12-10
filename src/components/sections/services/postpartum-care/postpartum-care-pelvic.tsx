import Link from "next/link";
import { ArrowRight, HeartPulse } from "@/components/ui/lucide";
import { postpartumPelvicRehab } from "@/content/pages/postpartum-care";
import { PostpartumImage } from "./postpartum-care-image";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 05 — Pelvic Floor & Physical Rehabilitation ("Understanding Your Body After Birth").
 */
export function PostpartumPelvicRehab() {
  return (
    <section
      id="postpartum-pelvic-rehab"
      aria-labelledby="postpartum-pelvic-rehab-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.pelvicBackdrop}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-5">
            <div>
              <p className="eyebrow">{postpartumPelvicRehab.eyebrow}</p>
              <h2
                id="postpartum-pelvic-rehab-heading"
                className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
              >
                {postpartumPelvicRehab.heading}
              </h2>

              <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
                {postpartumPelvicRehab.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <PostpartumImage
              imageKey="pelvicFloor"
              corner="tl"
              aspect="aspect-[16/10]"
              sizes="(max-width: 1023px) 92vw, (max-width: 1440px) 42vw, 560px"
            />

          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
            <ol role="list" className="divide-y divide-[var(--color-border)]">
              {postpartumPelvicRehab.items.map((item) => (
                <li
                  key={item.number}
                  className={`${styles.pelvicConcernItem} flex flex-col items-start gap-3 py-3.5 first:pt-1 last:pb-1 sm:grid sm:grid-cols-[2.25rem_minmax(0,1fr)] sm:gap-4`}
                >
                  <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-paper-dim font-body text-xs font-semibold tabular-nums text-terracotta-deep sm:size-9">
                    {item.number}
                  </span>
                  <div>
                    <h3 className={`font-display font-semibold text-ink ${styles.pelvicItemTitle}`}>{item.title}</h3>
                    <p className="mt-1 text-base leading-[1.58] text-ink-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-5 lg:col-span-full">
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 text-center sm:p-8">
              <span className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-paper-dim text-terracotta-deep">
                <HeartPulse aria-hidden="true" className="size-6" />
              </span>
              <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                {postpartumPelvicRehab.howTitle}
              </h3>
              <div className="mx-auto mt-2.5 max-w-prose space-y-2 text-sm leading-[1.6] text-ink-soft">
                {postpartumPelvicRehab.howParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flex justify-center text-center">
              <Link
                href={postpartumPelvicRehab.cta.href}
                className={`${styles.primaryBtn} w-full max-w-full text-center leading-snug sm:w-auto`}
              >
                <span className="min-w-0 text-balance">{postpartumPelvicRehab.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </PostpartumReveal>
    </section>
  );
}
