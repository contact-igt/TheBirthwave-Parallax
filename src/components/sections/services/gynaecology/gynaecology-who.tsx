"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  Calendar,
  Droplet,
  FileText,
  HeartPulse,
  Info,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "@/components/ui/lucide";
import { gynaecologyWho } from "@/content/pages/gynaecology";
import { GynaecologyImage } from "./gynaecology-image";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";

const POINT_ICONS = {
  calendar: Calendar,
  droplet: Droplet,
  activity: Activity,
  heartPulse: HeartPulse,
  shield: ShieldCheck,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  fileText: FileText,
} as const;

/**
 * Section 02 — Understanding Your Health ("A Place to Begin").
 */
export function GynaecologyWho() {
  const [activePoint, setActivePoint] = useState<number | null>(null);
  return (
    <section
      id="gynaecology-who"
      aria-labelledby="gynaecology-who-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.consultationBackdrop}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.86fr_1.18fr_0.58fr] lg:items-start lg:gap-10">
          <div className="max-w-md">
            <p className="eyebrow">{gynaecologyWho.eyebrow}</p>
            <h2
              id="gynaecology-who-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.6vw,2.4rem)] leading-[1.12] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {gynaecologyWho.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {gynaecologyWho.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6">
              <a href={gynaecologyWho.cta.href} className={styles.primaryBtn}>
                <span>{gynaecologyWho.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className={`font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase ${styles.consultationListHeading}`}>
              {gynaecologyWho.listHeading}
            </h3>

            <ul className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {gynaecologyWho.points.map((point, index) => {
                const Icon = POINT_ICONS[point.icon];
                return (
                  <li
                    key={point.text}
                    tabIndex={0}
                    onMouseEnter={() => setActivePoint(index)}
                    onFocus={() => setActivePoint(index)}
                    onMouseLeave={() => setActivePoint(null)}
                    onBlur={() => setActivePoint(null)}
                    className={`flex items-center gap-3.5 py-3 ${styles.consultationPoint} ${styles.consultationInteractive}`}
                  >
                    {activePoint === index ? (
                      <div className={styles.consultationPopover} role="note">
                        <span className={styles.consultationPopoverIllustration}><Image src={`/images/services/gynaecology-hover-${index + 1}.webp`} alt={`Watercolor illustration for ${point.text}`} fill sizes="160px" /></span>
                        <span className={styles.consultationDetailLabel}>A PLACE TO BEGIN</span>
                        <strong className={styles.consultationDetailText}>{point.text}</strong>
                        <span className={styles.consultationDetailCaption}>{gynaecologyWho.reassurance}</span>
                      </div>
                    ) : null}
                    <span
                      aria-hidden="true"
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full border border-terracotta/25 bg-[linear-gradient(145deg,#fffaf6,#f4e5dc)] text-terracotta-deep shadow-[0_2px_7px_rgba(83,48,36,0.08)] ${styles.consultationPointIcon}`}
                    >
                      <Icon className="size-4" strokeWidth={1.8} />
                    </span>
                    <span className="font-body text-sm leading-[1.5] font-medium text-ink sm:text-[0.9375rem]">
                      {point.text}
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className={`mt-4 ${styles.guidanceNote}`}>
              <Info aria-hidden="true" />
              <span>{gynaecologyWho.reassurance}</span>
            </p>
          </div>

          <div className="mx-auto w-full max-w-[240px] lg:max-w-none">
            <GynaecologyImage
              imageKey="understanding"
              corner="none"
              aspect="aspect-[3/4]"
              className={styles.archVertical}
              sizes="(max-width: 1023px) 240px, 240px"
            />
          </div>
        </div>
      </GynaecologyReveal>
    </section>
  );
}
