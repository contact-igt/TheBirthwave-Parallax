import { vaginismusWhatIs } from "@/content/pages/vaginismus";
import { VaginismusReveal } from "./vaginismus-reveal";
import styles from "./vaginismus-page.module.css";
import { Activity, HeartHandshake, BookOpen, FileText } from "@/components/ui/lucide";

/**
 * Section 2 — Understanding Vaginismus.
 * Evidence-based clinical overview with international medical sources,
 * treatment consensus, symptom indicators, and academic citations.
 */
export function VaginismusWhatIs() {
  return (
    <section
      id="vaginismus-what-is"
      aria-labelledby="vaginismus-what-is-heading"
      className="relative isolate scroll-mt-[var(--header-height)] bg-paper section-pad"
      style={{
        backgroundImage: "url('/images/vaginismus-information-background-v1.png')",
        backgroundPosition: "center",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }}
    >
      <VaginismusReveal className="container-birthwave max-w-4xl">
        <p className="eyebrow">{vaginismusWhatIs.eyebrow}</p>
        <h2
          id="vaginismus-what-is-heading"
          className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
        >
          {vaginismusWhatIs.heading}
        </h2>

        <p className="mt-6 text-lg leading-[var(--leading-relaxed)] text-ink-soft">
          {vaginismusWhatIs.intro}
        </p>

        {/* International medical sources & treatment evidence grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* International sources */}
          <div data-vaginismus-motion-card className={`${styles.hoverCard} rounded-xs border border-[var(--color-border)] bg-[var(--vaginismus-rose-wash)] p-7`}>
            <h3 className={styles.evidenceCardHeading}>
              {vaginismusWhatIs.internationalSources.heading}
            </h3>
            <div className="mt-5 space-y-4">
              {vaginismusWhatIs.internationalSources.items.map((item) => (
                <div key={item.source} className="border-t border-[var(--color-border)] pt-3 first:border-t-0 first:pt-0">
                  <strong className="block font-body text-sm font-semibold text-ink">
                    {item.source}
                  </strong>
                  <p className="mt-1 text-sm leading-[var(--leading-relaxed)] text-ink-soft">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Treatment evidence */}
          <div data-vaginismus-motion-card className={`${styles.hoverCard} rounded-xs border border-[var(--color-border)] bg-[var(--vaginismus-sky-wash)] p-7`}>
            <h3 className={styles.evidenceCardHeading}>
              {vaginismusWhatIs.evidence.heading}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm leading-[var(--leading-relaxed)] text-ink-soft">
              {vaginismusWhatIs.evidence.points.map((point) => (
                <li key={point} className={styles.evidencePoint}>
                  <span className={styles.evidenceDot} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* You may experience symptoms list */}
        <div className={styles.symptomLayout}>
        <div className={`${styles.symptomPanel} ${styles.hoverCard}`} data-vaginismus-motion-card>
          <p className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-ink uppercase">
            {vaginismusWhatIs.subhead}
          </p>
          <div className="mt-4 flex flex-col border-t border-[var(--color-border)]">
            {vaginismusWhatIs.points.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 border-b border-[var(--color-border)] py-4 font-body text-sm font-medium text-ink"
              >
                <span className={styles.symptomMarker} aria-hidden="true"><Activity className="size-4" /></span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reassurance note */}
        <div className={styles.symptomSidebar}>
          <p className={`${styles.symptomReassurance} ${styles.hoverCard}`}>
          <HeartHandshake aria-hidden="true" className="mb-3 size-6 text-terracotta-deep" />
          {vaginismusWhatIs.closing}
        </p>

        {/* Medical references */}
        <div className={`${styles.symptomReferences} ${styles.hoverCard}`}>
          <p className={styles.referenceHeading}>
            <BookOpen aria-hidden="true" className="size-5" />
            {vaginismusWhatIs.references.heading}
          </p>
          <ul>
            {vaginismusWhatIs.references.items.map((refItem) => (
              <li key={refItem}>
                <FileText aria-hidden="true" className={styles.referenceIcon} />
                <div>
                  <span className={styles.referenceSource}>{refItem.split(" — ")[0]}</span>
                  <span className={styles.referenceTitle}>{refItem.split(" — ").slice(1).join(" — ")}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        </div>
        </div>
      </VaginismusReveal>
    </section>
  );
}
