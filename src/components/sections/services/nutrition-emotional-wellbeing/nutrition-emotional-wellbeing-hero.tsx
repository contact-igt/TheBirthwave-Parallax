import Link from "next/link";
import { ArrowRight, MapPin } from "@/components/ui/lucide";
import { nutritionHero } from "@/content/pages/nutrition-emotional-wellbeing";
import { NutritionImage } from "./nutrition-emotional-wellbeing-image";
import styles from "./nutrition-page.module.css";

/**
 * Section 01 — Hero.
 */
export function NutritionHero() {
  return (
    <section
      id="nutrition-hero"
      aria-labelledby="nutrition-hero-heading"
      className={styles.heroSection}
    >
      <div className="container-birthwave">
        <div className="grid items-center gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          <div className={`max-w-xl ${styles.heroCopy}`}>
            <p className="eyebrow">{nutritionHero.eyebrow}</p>

            <h1
              id="nutrition-hero-heading"
              className="mt-3.5 font-display text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.08] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {nutritionHero.headingLead}{" "}
              <span className="serif-emphasis text-terracotta-deep">
                {nutritionHero.headingEmphasis}
              </span>{" "}
              {nutritionHero.headingTail}
            </h1>

            <p className="mt-4 font-body text-base leading-snug font-semibold text-ink sm:text-lg">
              {nutritionHero.subheadline}
            </p>

            <div className="mt-3 space-y-2.5 text-[0.9375rem] leading-[1.65] text-ink-soft">
              {nutritionHero.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href={nutritionHero.primaryCta.href} className={styles.primaryBtn}>
                <span>{nutritionHero.primaryCta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
              <a href={nutritionHero.secondaryCta.href} className={styles.secondaryBtn}>
                {nutritionHero.secondaryCta.label}
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 font-body text-xs font-medium text-ink-soft sm:text-sm">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-terracotta-deep" />
              <span>{nutritionHero.location}</span>
            </p>
          </div>

          <div className={`order-first w-full lg:order-none ${styles.heroMedia}`}>
            <NutritionImage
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
