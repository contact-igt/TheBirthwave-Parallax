import Link from "next/link";
import { ArrowDown, Baby, BookOpen, Flower2, Footprints, HandHeart, HeartPulse, Sprout } from "@/components/ui/lucide";
import { serviceNavigation } from "@/content/our-services-content";
import { Button } from "@/components/ui/button";
import styles from "./services-overview.module.css";

const chapterIcons = {
  "#womens-health": Flower2,
  "#fertility-preconception": Sprout,
  "#pregnancy-care": HeartPulse,
  "#birth-preparation": BookOpen,
  "#birth-options": Footprints,
  "#postpartum-care": HandHeart,
  "#newborn-care": Baby,
};

/**
 * Section 02 — Service Navigation ("Start Where You Are").
 * Features 7 clear doorways into our service chapters with direct in-page anchor links.
 */
export function ServicesNavigationSection() {
  return (
    <section
      id="service-navigation"
      aria-labelledby="services-nav-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1.5rem)] ${styles.section} ${styles.overview}`}
    >
      {/* Anchor alias so #find-care also lands cleanly here */}
      <div id="find-care" className="absolute -top-[calc(var(--header-height)+1.5rem)]" aria-hidden="true" />

      <div className="container-birthwave">
        {/* Section Header */}
        <header className="max-w-2xl">
          <p className="eyebrow text-terracotta-deep font-semibold">{serviceNavigation.eyebrow}</p>
          <h2
            id="services-nav-heading"
            className="mt-3 text-h2 leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {serviceNavigation.heading}
          </h2>
        </header>

        {/* 7 Navigation Cards Grid */}
        <div className={styles.tiles}>
          {serviceNavigation.items.map((item, index) => {
            const Icon = chapterIcons[item.href];
            const num = String(index + 1).padStart(2, "0");
            return (
              <Link
                key={item.title}
                href={item.href}
                className={styles.tile}
              >
                <div className={styles.tileContent}>
                  <div className={styles.tileHeader} aria-hidden="true">
                    <span className={styles.tileIcon}><Icon size={26} strokeWidth={1.7} /></span>
                    <span className={styles.tileNumber}>{num}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className={styles.tileFooter}>
                  Explore chapter
                  <ArrowDown aria-hidden="true" size={18} />
                </div>
              </Link>
            );
          })}
        </div>

        {/* This action jumps into the chapters rather than reloading /services. */}
        <div className="mt-8">
          <Button href={serviceNavigation.cta.href} variant="primary">
            {serviceNavigation.cta.label.replace(/\s*→$/, "")}
          </Button>
        </div>
      </div>
    </section>
  );
}
