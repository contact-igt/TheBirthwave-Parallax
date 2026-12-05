"use client";

import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone } from "@/components/ui/lucide";
import { useEffect, useState } from "react";
import { gynaecologyEnquiry, gynaecologyMobileCta } from "@/content/pages/gynaecology";
import { cx } from "@/lib/cx";
import { GynaecologyImage } from "./gynaecology-image";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";

/**
 * Section 12 — Final Consultation CTA ("Your Health, Your Next Step").
 * Clean closing CTA banner matching the reference composition (no inline form).
 */
export function GynaecologyEnquiry() {
  return (
    <section
      id="gynaecology-enquiry"
      aria-labelledby="gynaecology-enquiry-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] bg-paper-dim/65 ${styles.sectionCompact}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white">
          <div className="grid items-stretch lg:grid-cols-[0.86fr_1.14fr]">
            <GynaecologyImage
              imageKey="closing"
              corner="none"
              aspect="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[20rem]"
              sizes="(max-width: 1023px) 92vw, 480px"
            />

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <p className="eyebrow">{gynaecologyEnquiry.eyebrow}</p>
                <h2
                  id="gynaecology-enquiry-heading"
                  className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
                >
                  {gynaecologyEnquiry.heading}
                </h2>

                <div className="mt-3.5 space-y-2 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
                  {gynaecologyEnquiry.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className={`mt-6 gap-3 ${styles.cardActions}`}>
                  <Link href={gynaecologyEnquiry.primaryCta.href} className={styles.primaryBtn}>
                    <span>{gynaecologyEnquiry.primaryCta.label}</span>
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                  <a
                    href={gynaecologyEnquiry.secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.secondaryBtn}
                  >
                    <MessageCircle aria-hidden="true" className="size-3.5" />
                    <span>{gynaecologyEnquiry.secondaryCta.label}</span>
                  </a>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-border)] pt-4 text-xs text-ink-soft sm:text-sm">
                <span className="font-display font-semibold text-ink">
                  {gynaecologyEnquiry.clinicName}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-terracotta-deep" />
                  <span>{gynaecologyEnquiry.address}</span>
                </span>
                <a
                  href={`tel:${gynaecologyEnquiry.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-4 hover:text-terracotta-deep"
                >
                  <Phone aria-hidden="true" className="size-3.5 shrink-0 text-terracotta-deep" />
                  <span>{gynaecologyEnquiry.phone}</span>
                </a>
                <span className="font-medium text-terracotta-deep">
                  {gynaecologyEnquiry.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>
      </GynaecologyReveal>
    </section>
  );
}

export function GynaecologyMobileEnquiryBar() {
  const [pastHero, setPastHero] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("gynaecology-hero");
    const cta = document.getElementById("gynaecology-enquiry");
    if (!hero || !cta) return;

    const heroObserver = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      threshold: 0,
    });
    const ctaObserver = new IntersectionObserver(([entry]) => setCtaVisible(entry.isIntersecting), {
      threshold: 0.05,
    });
    heroObserver.observe(hero);
    ctaObserver.observe(cta);

    return () => {
      heroObserver.disconnect();
      ctaObserver.disconnect();
    };
  }, []);

  const visible = pastHero && !ctaVisible;

  return (
    <div
      className={cx(
        "fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-paper px-4 py-3 transition-transform duration-[var(--duration-base)] ease-[var(--ease-signature)] sm:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      inert={!visible}
    >
      <Link href={gynaecologyMobileCta.href} className={cx(styles.primaryBtn, "w-full")}>
        {gynaecologyMobileCta.label}
      </Link>
    </div>
  );
}
