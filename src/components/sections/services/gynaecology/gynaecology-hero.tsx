import Link from "next/link";
import { ArrowRight, MapPin } from "@/components/ui/lucide";
import { gynaecologyHero } from "@/content/pages/gynaecology";
import { GynaecologyImage } from "./gynaecology-image";
import styles from "./gynaecology-page.module.css";

/**
 * Section 01 — Hero.
 */
export function GynaecologyHero() {
  return (
    <section
      id="gynaecology-hero"
      aria-labelledby="gynaecology-hero-heading"
      className={styles.heroSection}
    >
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          <div className={`max-w-xl ${styles.heroCopy}`}>
            <p className="eyebrow">{gynaecologyHero.eyebrow}</p>

            <h1
              id="gynaecology-hero-heading"
              className="mt-3.5 font-display text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.08] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {gynaecologyHero.headingLead}{" "}
              <span className="serif-emphasis font-medium text-terracotta-deep">
                {gynaecologyHero.headingEmphasis}
              </span>{" "}
              {gynaecologyHero.headingTail}
            </h1>

            <p className="mt-4 font-body text-base leading-snug font-semibold text-ink sm:text-lg">
              {gynaecologyHero.subheadline}
            </p>

            <div className="mt-3 space-y-2.5 text-[0.9375rem] leading-[1.65] text-ink-soft">
              {gynaecologyHero.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className={`mt-6 gap-3 ${styles.cardActions}`}>
              <Link href={gynaecologyHero.primaryCta.href} className={styles.primaryBtn}>
                <span>{gynaecologyHero.primaryCta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
              <a href={gynaecologyHero.secondaryCta.href} className={styles.secondaryBtn}>
                {gynaecologyHero.secondaryCta.label}
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 font-body text-xs font-medium text-ink-soft sm:text-sm">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-terracotta-deep" />
              <span>{gynaecologyHero.location}</span>
            </p>
          </div>

          <div className={`order-first w-full lg:order-none ${styles.heroMedia}`}>
            <GynaecologyImage
              imageKey="hero"
              corner="none"
              aspect="aspect-[4/3] lg:aspect-[5/4]"
              className={styles.heroVisual}
              sizes="(max-width: 1023px) 100vw, 45vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
