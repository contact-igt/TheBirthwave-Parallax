import Link from "next/link";
import { ArrowRight, MapPin } from "@/components/ui/lucide";
import { postpartumHero } from "@/content/pages/postpartum-care";
import { PostpartumImage } from "./postpartum-care-image";
import styles from "./postpartum-page.module.css";

/**
 * Section 01 — Hero.
 */
export function PostpartumHero() {
  return (
    <section
      id="postpartum-hero"
      aria-labelledby="postpartum-hero-heading"
      className={styles.heroSection}
    >
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          <div className="max-w-xl">
            <p className="eyebrow">{postpartumHero.eyebrow}</p>

            <h1
              id="postpartum-hero-heading"
              className="mt-3.5 font-display text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.08] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {postpartumHero.headingLead}{" "}
              <span className="serif-emphasis text-terracotta-deep">
                {postpartumHero.headingEmphasis}
              </span>{" "}
              {postpartumHero.headingTail}
            </h1>

            <p className="mt-4 font-body text-base leading-snug font-semibold text-ink sm:text-lg">
              {postpartumHero.subheadline}
            </p>

            <div className="mt-3 space-y-2.5 text-[0.9375rem] leading-[1.65] text-ink-soft">
              {postpartumHero.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href={postpartumHero.primaryCta.href} className={`${styles.primaryBtn} max-w-full text-center leading-snug`}>
                <span className="min-w-0 text-balance">{postpartumHero.primaryCta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
              <a href={postpartumHero.secondaryCta.href} className={`${styles.secondaryBtn} max-w-full text-center leading-snug`}>
                {postpartumHero.secondaryCta.label}
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 font-body text-xs font-medium text-ink-soft sm:text-sm">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-terracotta-deep" />
              <span>{postpartumHero.location}</span>
            </p>
          </div>

          <div className="order-first w-full lg:order-none">
            <PostpartumImage
              imageKey="hero"
              corner="none"
              aspect="aspect-[4/3] lg:aspect-[5/4]"
              className={styles.heroVisual}
              sizes="(max-width: 1023px) 92vw, 45vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
