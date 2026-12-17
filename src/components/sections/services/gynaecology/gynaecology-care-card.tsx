"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import styles from "./gynaecology-page.module.css";

type CareItem = (typeof import("@/content/pages/gynaecology").gynaecologyCareAreas.items)[number];

export function GynaecologyCareCard({ item, number, icon }: { item: CareItem; number: string; icon: React.ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const paragraphs = item.paragraphs;
  const hasMore = paragraphs.length > 1;
  const preview = paragraphs.length > 1
    ? paragraphs.slice(0, 2).join(" ")
    : paragraphs[0];
  const detailsId = `care-card-details-${number}`;

  return (
    <article className={`${styles.careCard} ${expanded ? styles.careCardExpanded : ""}`}>
      <div>
        <div className="flex items-center justify-between gap-2">
          <span aria-hidden="true" className={`${styles.careCardIcon} flex size-8 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep`}>{icon}</span>
          <span aria-hidden="true" className={`${styles.careCardNumber} inline-grid h-7 min-w-10 shrink-0 place-items-center rounded-full border border-terracotta/30 bg-paper-dim px-2 font-body text-xs leading-none font-semibold tracking-wide text-terracotta-deep tabular-nums`}>{number}</span>
        </div>
        <h3 className={`mt-3.5 font-display font-semibold text-ink ${styles.careCardTitle}`}>{item.title}</h3>
        <div className={`mt-2 text-[0.9375rem] leading-relaxed text-ink-soft ${!expanded && hasMore ? styles.careCardPreview : ""}`}>
          <p>{!expanded ? preview : paragraphs[0]}</p>
          {hasMore ? <div id={detailsId} hidden={!expanded} className="space-y-2">{paragraphs.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div> : null}
        </div>
      </div>
      <div className={`${styles.careCardFooter} ${"relatedLink" in item && item.relatedLink ? styles.careCardFooterWithLink : ""}`}>
        {hasMore ? <button type="button" aria-expanded={expanded} aria-controls={detailsId} onClick={() => setExpanded((value) => !value)} className={styles.careCardToggle}>
          {expanded ? "Read less" : "Read more"}
          <ArrowRight aria-hidden="true" className={`${styles.careCardToggleIcon} ${expanded ? styles.careCardToggleIconExpanded : ""}`} />
        </button> : null}
        {"relatedLink" in item && item.relatedLink ? <div className={styles.careCardRelatedLink}>
          <Link href={item.relatedLink.href} className={`group ${styles.careCardExploreButton}`}>
            <span>{item.relatedLink.label}</span>
            <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5" />
          </Link>
        </div> : null}
      </div>
    </article>
  );
}
