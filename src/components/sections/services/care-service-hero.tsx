"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ensureScrollTriggerRegistered, gsap } from "@/motion/gsap-scroll";
import { MapPin } from "@/components/ui/lucide";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { heroFocalPointClassName, heroFocalPointStyle, type HeroFocalPoint } from "@/lib/hero-focal-point";
import styles from "./fertility-preconception/fertility-preconception.module.css";

interface HeroLink {
  label: string;
  href: string;
}

interface HeroImage {
  src: string | StaticImageData;
  alt: string;
  objectPosition?: string;
  focalPoint?: HeroFocalPoint;
  frameSizeClassName?: string;
}

export interface CareServiceHeroProps {
  id?: string;
  eyebrow: string;
  heading: string | readonly [lead: string, emphasis: string, tail?: string];
  seoH1?: string;
  supporting?: string;
  body?: string | readonly string[];
  closingStatement?: string;
  noteLink?: {
    prefix: string;
    linkLabel: string;
    href: string;
    suffix?: string;
  };
  primaryCta?: HeroLink;
  secondaryCta?: HeroLink;
  image?: HeroImage;
  fallbackLabel?: string;
  fallbackGradient?: string;
  disclosure?: string;
  location?: string;
  scrollMotion?: boolean;
}

const stripArrow = (label: string) => label.replace(/\s*[↗→↓]\s*$/, "");

/**
 * Shared hero for every care service route, built on the Fertility &
 * Preconception hero: copy and the primary action alongside one clean
 * photograph in a single frame. Photo first on mobile, with two
 * balanced columns from `lg`. The frame height is clamped to the viewport so
 * the headline and primary button stay above the fold on short desktop screens.
 */
export function CareServiceHero({
  id,
  eyebrow,
  heading,
  seoH1,
  supporting,
  body,
  closingStatement,
  noteLink,
  primaryCta,
  secondaryCta,
  image,
  fallbackLabel = "Approved photography pending",
  fallbackGradient,
  disclosure,
  location,
  scrollMotion = false,
}: CareServiceHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingId = id ? `${id}-heading` : "care-service-hero-heading";
  const paragraphs = typeof body === "string" ? [body] : (body ?? []);
  const displayHeadline =
    typeof heading === "string" ? (
      heading
    ) : (
      <>
        {heading[0]}{" "}
        <span className="serif-emphasis text-terracotta-deep">{heading[1]}</span>
        {heading[2] ? ` ${heading[2]}` : null}
      </>
    );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    ensureScrollTriggerRegistered();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const copy = section.querySelector<HTMLElement>("[data-hero-copy]");
      const imageFrame = section.querySelector<HTMLElement>("[data-hero-image]");
      const figure = section.querySelector<HTMLElement>("[data-hero-figure]");
      if (!copy || !imageFrame || !figure) return;
      const image = imageFrame.querySelector<HTMLElement>("img");
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(copy.children, { x: -18, y: 16, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: 0.82, stagger: 0.11 })
        .fromTo(figure, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, "<0.08");
      if (image) timeline.fromTo(image, { scale: 1.045 }, { scale: 1, duration: 1.2, ease: "power2.out" }, "<0.02");
      const desktop = gsap.matchMedia();
      if (scrollMotion) {
        desktop.add("(min-width: 900px)", () => {
          const drift = gsap.fromTo(imageFrame, { y: -8 }, {
            y: 8,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.8 },
          });
          return () => drift.kill();
        });
      }
      return () => { desktop.revert(); timeline.kill(); gsap.set([copy.children, figure, image].filter(Boolean), { clearProps: "all" }); };
    });
    return () => mm.revert();
  }, [scrollMotion]);

  return (
    <section ref={sectionRef} id={id} aria-labelledby={headingId} className="relative isolate bg-paper">
      <div className="container-birthwave pt-[calc(var(--header-height)+2rem)] pb-14 lg:pt-[calc(var(--header-height)+2.5rem)] lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-xl" data-hero-copy>
            {seoH1 ? (
              <>
                <h1 id={headingId} className="eyebrow">
                  {seoH1}
                </h1>
                <p className={`${styles.display} ${styles.h1} mt-5`}>
                  {displayHeadline}
                </p>
              </>
            ) : (
              <>
                <p className="eyebrow">{eyebrow}</p>
                <h1 id={headingId} className={`${styles.display} ${styles.h1} mt-5`}>
                  {displayHeadline}
                </h1>
              </>
            )}
            {supporting ? (
              <p className="mt-6 max-w-[44ch] text-xl leading-[var(--leading-relaxed)] font-medium text-ink">
                {supporting}
              </p>
            ) : null}

            {paragraphs.length > 0 ? (
              <div className="mt-4 max-w-[48ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : null}

            {closingStatement ? (
              <p className="mt-4 max-w-[48ch] text-base leading-[var(--leading-relaxed)] text-ink">
                <strong>{closingStatement}</strong>
              </p>
            ) : null}

            {noteLink ? (
              <p className="mt-4 max-w-[48ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">
                {noteLink.prefix}
                <Link
                  href={noteLink.href}
                  className="font-semibold text-terracotta-deep underline decoration-current/40 underline-offset-4 hover:text-ink"
                >
                  {noteLink.linkLabel}
                </Link>
                {noteLink.suffix ?? ""}
              </p>
            ) : null}

            {primaryCta || secondaryCta ? (
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                {primaryCta ? (
                  <Button href={primaryCta.href} variant="primary">
                    {stripArrow(primaryCta.label)}
                  </Button>
                ) : null}
                {secondaryCta ? <CtaLink href={secondaryCta.href}>{stripArrow(secondaryCta.label)}</CtaLink> : null}
              </div>
            ) : null}

            {location ? (
              <p className="mt-8 flex items-center gap-2 font-body text-sm text-ink-soft">
                <MapPin aria-hidden="true" className="size-4 shrink-0 text-terracotta-deep" />
                <span>{location}</span>
              </p>
            ) : null}
          </div>

          <figure data-hero-figure className={image ? "order-first w-full lg:order-none" : "w-full"}>
            <div data-hero-image className={`relative overflow-hidden rounded-t-[var(--radius-panel)] rounded-b-[var(--radius-md)] bg-paper-dim ${image?.frameSizeClassName ?? "aspect-[4/3] sm:aspect-[5/4] lg:aspect-auto lg:h-[clamp(28rem,calc(100dvh-14rem),38rem)]"}`}>
              {image ? (
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1023px) 92vw, 540px"
                  className={`h-full w-full object-cover ${image.focalPoint ? heroFocalPointClassName(image.focalPoint) : ""}`}
                  style={{
                    objectFit: "cover",
                    ...(image.focalPoint ? heroFocalPointStyle(image.focalPoint) : { objectPosition: image.objectPosition }),
                  }}
                />
              ) : (
                <div
                  className="absolute inset-0 grid place-items-center px-8 text-center text-sm font-semibold tracking-[.08em] text-ink-soft uppercase"
                  style={{ backgroundImage: fallbackGradient }}
                >
                  {fallbackLabel}
                </div>
              )}
            </div>
            {disclosure ? <figcaption className="mt-2 font-body text-xs text-ink-soft">{disclosure}</figcaption> : null}
          </figure>
        </div>
      </div>
    </section>
  );
}
