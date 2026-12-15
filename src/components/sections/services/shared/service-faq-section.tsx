"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "@/components/ui/lucide";
import type { CSSProperties, ReactNode } from "react";
import styles from "./service-conversion.module.css";

interface ServiceFaqProps {
  id: string;
  eyebrow: string;
  heading: string;
  description?: string;
  items: readonly { question: string; answer: string; ctaLink?: { label: string; href: string } }[];
  media?: { src: string; alt: string; objectPosition?: string; unoptimized?: boolean };
  mediaCaption?: string;
  children?: ReactNode;
  initialVisibleCount?: number;
  itemMotionAttribute?: string;
  introMotionAttribute?: string;
}

/** Pregnancy's editorial split and card accordion, shared by service pages. */
export function ServiceFaqSection({ id, eyebrow, heading, description, items, media, mediaCaption, children, initialVisibleCount, itemMotionAttribute, introMotionAttribute }: ServiceFaqProps) {
  const [expanded, setExpanded] = useState(false);
  const limit = initialVisibleCount ?? 5;
  const introMotion = (index: number) => introMotionAttribute ? {
    [introMotionAttribute]: "",
    style: { "--birth-prep-index": index } as CSSProperties,
  } : {};
  return (
    <section id={id} aria-labelledby={`${id}-heading`} data-service-faq className={styles.faq}>
      <div className={`container-birthwave ${styles.faqGrid}`}>
        <div className={styles.faqIntro} data-pregnancy-motion-extra={id === "pregnancy-faq" ? "left" : undefined}>
          <p {...introMotion(0)} className={styles.eyebrow}><span aria-hidden="true" />{eyebrow}</p>
          <h2 {...introMotion(1)} id={`${id}-heading`} className={styles.faqHeading}>{heading}</h2>
          {description ? <p {...introMotion(2)} className={styles.description}>{description}</p> : null}
          {media ? (
            <figure {...introMotion(3)} className={styles.faqMedia}>
              <div className={styles.faqPhoto}>
                <Image src={media.src} alt={media.alt} fill sizes="(max-width: 1023px) 90vw, 480px" unoptimized={media.unoptimized} className={styles.image} style={{ objectPosition: media.objectPosition }} />
              </div>
              {mediaCaption ? <figcaption>{mediaCaption}</figcaption> : null}
            </figure>
          ) : null}
          {children}
        </div>
        <div id={`${id}-list`} className={styles.accordion} data-pregnancy-faq-motion={id === "pregnancy-faq" ? "true" : undefined}>
          {items.map((item, index) => (
            <details key={item.question} hidden={!expanded && index >= limit} className={styles.faqItem} data-birth-prep-item={itemMotionAttribute ? "" : undefined} style={itemMotionAttribute ? { "--birth-prep-index": index } as CSSProperties : undefined}>
              <summary id={`${id}-q-${index}`}><span>{item.question}</span><span className={styles.chevron} aria-hidden="true"><ChevronDown size={16} /></span></summary>
              <div id={`${id}-a-${index}`} className={styles.answer}>
                {item.answer}
                {item.ctaLink ? <a href={item.ctaLink.href}>{item.ctaLink.label}</a> : null}
              </div>
            </details>
          ))}
          {items.length > limit ? (
            <button type="button" aria-expanded={expanded} aria-controls={`${id}-list`} onClick={() => setExpanded((value) => !value)} className={styles.faqMoreButton}>
              <span>{expanded ? "Show fewer FAQs" : "Read more FAQs"}</span>
              {!expanded ? <span className={styles.faqMoreCount}>{items.length - limit}</span> : null}
              <ChevronDown aria-hidden="true" size={16} className={expanded ? "rotate-180" : ""} />
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
