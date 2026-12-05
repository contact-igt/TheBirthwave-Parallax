"use client";

import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone } from "@/components/ui/lucide";
import { useEffect, useState } from "react";
import { postpartumEnquiry, postpartumMobileCta } from "@/content/pages/postpartum-care";
import { cx } from "@/lib/cx";
import { PostpartumImage } from "./postpartum-care-image";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 13 — Final Consultation CTA ("Care Doesn't End At Childbirth").
 * Clean closing CTA banner matching the page architecture without an inline form.
 */
export function PostpartumEnquiry() {
  return (
    <section
      id="postpartum-enquiry"
      aria-labelledby="postpartum-enquiry-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] bg-paper-dim/65 ${styles.sectionCompact}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white">
          <div className="grid items-stretch lg:grid-cols-[0.86fr_1.14fr]">
            <PostpartumImage
              imageKey="closing"
              corner="none"
              aspect="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[20rem]"
              sizes="(max-width: 1023px) 92vw, 480px"
            />

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <p className="eyebrow">{postpartumEnquiry.eyebrow}</p>
                <h2
                  id="postpartum-enquiry-heading"
                  className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
                >
                  {postpartumEnquiry.heading}
                </h2>

                <div className="mt-3.5 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
                  {postpartumEnquiry.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={postpartumEnquiry.primaryCta.href} className={`${styles.primaryBtn} w-full text-center sm:w-auto`}>
                    <span>{postpartumEnquiry.primaryCta.label}</span>
                    <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                  </Link>
                  <a
                    href={postpartumEnquiry.secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.secondaryBtn} w-full text-center sm:w-auto`}
                  >
                    <MessageCircle aria-hidden="true" className="size-3.5 shrink-0" />
                    <span>{postpartumEnquiry.secondaryCta.label}</span>
                  </a>
                </div>
              </div>

              <div className="mt-7 space-y-2 border-t border-[var(--color-border)] pt-4 text-xs text-ink-soft sm:text-sm">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="font-display font-semibold text-ink">
                    {postpartumEnquiry.clinicName}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-terracotta-deep" />
                    <span>{postpartumEnquiry.address}</span>
                  </span>
                  <a
                    href={`tel:${postpartumEnquiry.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-4 hover:text-terracotta-deep"
                  >
                    <Phone aria-hidden="true" className="size-3.5 shrink-0 text-terracotta-deep" />
                    <span>{postpartumEnquiry.phone}</span>
                  </a>
                  <span className="font-medium text-terracotta-deep">
                    {postpartumEnquiry.tagline}
                  </span>
                </div>
                <p className="text-xs text-ink-soft/90">{postpartumEnquiry.urgentNote}</p>
              </div>
            </div>
          </div>
        </div>
      </PostpartumReveal>
    </section>
  );
}

export function PostpartumMobileEnquiryBar() {
  const [pastHero, setPastHero] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("postpartum-hero");
    const cta = document.getElementById("postpartum-enquiry");
    if (!hero || !cta) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    const ctaObserver = new IntersectionObserver(
      ([entry]) => setCtaVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );

    heroObserver.observe(hero);
    ctaObserver.observe(cta);

    return () => {
      heroObserver.disconnect();
      ctaObserver.disconnect();
    };
  }, []);

  const show = pastHero && !ctaVisible;

  return (
    <div
      className={cx(
        "fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-paper/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] backdrop-blur-md transition-[opacity,transform] duration-[var(--duration-base)] md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <Link
        href={postpartumMobileCta.href}
        tabIndex={show ? 0 : -1}
        className={`${styles.primaryBtn} w-full justify-center`}
      >
        <span>{postpartumMobileCta.label}</span>
        <ArrowRight aria-hidden="true" className="size-3.5" />
      </Link>
    </div>
  );
}
