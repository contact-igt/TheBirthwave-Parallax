import Link from "next/link";
import { ArrowRight, MapPin } from "@/components/ui/lucide";
import { lactationHero } from "@/content/pages/lactation";
import { LactationImage } from "./lactation-image";
import styles from "./lactation-page.module.css";

/**
 * Section 01 — Hero.
 */
export function LactationHero() {
  return (
    <section
      id="lactation-hero"
      aria-labelledby="lactation-hero-heading"
      className={styles.heroSection}
    >
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          <div className="max-w-xl">
            <p className="eyebrow">{lactationHero.eyebrow}</p>

            <h1
              id="lactation-hero-heading"
              className="mt-3.5 font-display leading-[1.08] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {lactationHero.headingLead}{" "}
              <span className="serif-emphasis text-terracotta-deep">
                {lactationHero.headingEmphasis}
              </span>{" "}
              {lactationHero.headingTail}
            </h1>

            <p className="mt-4 font-body text-base leading-snug font-semibold text-ink sm:text-lg">
              {lactationHero.subheadline}
            </p>

            <div className="mt-3 space-y-2.5 text-[0.9375rem] leading-[1.65] text-ink-soft">
              {lactationHero.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href={lactationHero.primaryCta.href} className={`${styles.primaryBtn} sm:w-auto`}>
                <span className="min-w-0 text-balance">{lactationHero.primaryCta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
              <a href={lactationHero.secondaryCta.href} className={`${styles.secondaryBtn} sm:w-auto`}>
                <span className="min-w-0 text-balance">{lactationHero.secondaryCta.label}</span>
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 font-body text-xs font-medium text-ink-soft sm:text-sm">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-terracotta-deep" />
              <span>{lactationHero.location}</span>
            </p>
          </div>

          <div className="order-first w-full lg:order-none">
            <LactationImage
              imageKey="hero"
              corner="none"
              aspect="aspect-[4/3] lg:aspect-[5/4]"
              className={styles.heroVisual}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
