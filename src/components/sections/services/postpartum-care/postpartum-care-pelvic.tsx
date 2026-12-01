import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--pp-band-sky)] ${styles.sectionCompact}`}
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
              sizes="(max-width: 1023px) 92vw, 440px"
            />

            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
              <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                {postpartumPelvicRehab.howTitle}
              </h3>
              <div className="mt-2.5 space-y-2 text-sm leading-[1.6] text-ink-soft">
                {postpartumPelvicRehab.howParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <Link href={postpartumPelvicRehab.cta.href} className={styles.primaryBtn}>
                <span>{postpartumPelvicRehab.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
            <ol className="divide-y divide-[var(--color-border)]">
              {postpartumPelvicRehab.items.map((item) => (
                <li
                  key={item.number}
                  className="grid gap-1.5 py-4 first:pt-1 last:pb-1 sm:grid-cols-[2.5rem_1fr] sm:gap-3"
                >
                  <span className="font-body text-xs font-semibold tracking-wider text-sky-deep sm:pt-1">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm leading-[1.58] text-ink-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </PostpartumReveal>
    </section>
  );
}
