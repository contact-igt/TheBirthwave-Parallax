import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowRight, TriangleAlert } from "@/components/ui/lucide";
import type { ReactNode } from "react";
import { postpartumEmotional } from "@/content/pages/postpartum-care";
import anxiety from "../../../../../public/images/services/postpartum-emotional-anxiety.webp";
import babyBlues from "../../../../../public/images/services/postpartum-emotional-baby-blues.webp";
import birthDistress from "../../../../../public/images/services/postpartum-emotional-birth-distress.webp";
import depression from "../../../../../public/images/services/postpartum-emotional-depression.webp";
import reachOut from "../../../../../public/images/services/postpartum-emotional-reach-out.webp";
import relationships from "../../../../../public/images/services/postpartum-emotional-relationships.webp";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

const emotionalArtwork = {
  "01": babyBlues,
  "02": anxiety,
  "03": depression,
  "04": birthDistress,
  "05": relationships,
} as const;

function EmotionalCard({
  title,
  number,
  image,
  children,
  action,
}: {
  title: string;
  number: string;
  image: StaticImageData;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <article className={`${styles.emotionalCard} flex min-w-0 flex-col gap-4 rounded-3xl border border-terracotta/35 bg-white p-4 shadow-sm lg:p-5`}>
      <div className="relative flex justify-center">
        <span aria-hidden="true" className="absolute start-0 top-0 grid size-9 place-items-center rounded-full bg-terracotta-deep text-sm font-semibold tabular-nums text-white">
          {number}
        </span>
        <Image
          src={image}
          alt=""
          sizes="(min-width: 1024px) 128px, 112px"
          className="size-28 object-contain mix-blend-multiply lg:size-32"
        />
      </div>
      <div className="min-w-0">
        <h4 className="text-card-title font-semibold leading-tight text-ink">{title}</h4>
        <div className="mt-2 space-y-2 text-base leading-[var(--leading-relaxed)] text-ink-soft">{children}</div>
      </div>
      {action}
    </article>
  );
}

/**
 * Section 07 — Emotional Well-being After Childbirth ("How You Feel Matters").
 */
export function PostpartumEmotional() {
  return (
    <section
      id="postpartum-emotional"
      aria-labelledby="postpartum-emotional-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.emotionalBackdrop}`}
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

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {postpartumEmotional.items.map((item) => (
            <EmotionalCard key={item.number} title={item.title} number={item.number} image={emotionalArtwork[item.number]}>
              <p>{item.body}</p>
            </EmotionalCard>
          ))}

          <EmotionalCard
            title={postpartumEmotional.reachOutTitle}
            number={String(postpartumEmotional.items.length + 1).padStart(2, "0")}
            image={reachOut}
            action={
              <div className="mt-auto">
                <Link href={postpartumEmotional.cta.href} className={`${styles.primaryBtn} w-full max-w-full text-center leading-snug sm:w-auto`}>
                  <span className="min-w-0 text-balance">{postpartumEmotional.cta.label}</span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </div>
            }
          >
            {postpartumEmotional.reachOutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </EmotionalCard>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-coral/40 bg-white px-4 py-4 sm:items-center sm:px-5">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-paper-dim text-terracotta-deep sm:size-10">
            <TriangleAlert className="size-5" />
          </span>
          <p className="text-sm leading-[1.6] font-medium text-ink sm:text-base">
            {postpartumEmotional.importantNote}
          </p>
        </div>
      </PostpartumReveal>
    </section>
  );
}
