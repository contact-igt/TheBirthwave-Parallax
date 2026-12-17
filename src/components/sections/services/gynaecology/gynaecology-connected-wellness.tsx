import Link from "next/link";
import { Activity, ArrowUpRight, HeartHandshake, Leaf, Sprout } from "@/components/ui/lucide";
import { gynaecologyConnectedWellness } from "@/content/pages/gynaecology";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";

const WELLNESS_ICONS = {
  nutrition: Leaf,
  physiotherapy: Activity,
  emotional: HeartHandshake,
  fertility: Sprout,
};

/**
 * Section 09 — Connected Women's Wellness ("Beyond the Consultation").
 */
export function GynaecologyConnectedWellness() {
  return (
    <section
      id="gynaecology-connected-wellness"
      aria-labelledby="gynaecology-connected-wellness-heading"
      className={`relative isolate border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.wellnessBackdrop}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:items-start lg:gap-12">
          <div className="max-w-lg">
            <p className="eyebrow">{gynaecologyConnectedWellness.eyebrow}</p>
            <h2
              id="gynaecology-connected-wellness-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {gynaecologyConnectedWellness.heading}
            </h2>

            <div className="mt-4 space-y-2.5 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
              {gynaecologyConnectedWellness.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-5 border-l-2 border-terracotta pl-3.5 text-xs leading-[1.6] text-ink-soft sm:text-sm">
              {gynaecologyConnectedWellness.disclaimer}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {gynaecologyConnectedWellness.items.map((item) => {
              const Icon = WELLNESS_ICONS[item.icon];

              return (
                <article key={item.title} className={styles.careCard}>
                  <div>
                    <span aria-hidden="true" className="mb-3 grid size-10 place-items-center rounded-full bg-paper-dim text-terracotta-deep">
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <h3 className={`font-display font-semibold text-ink ${styles.careCardTitle}`}>{item.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                      {item.body}
                    </p>
                  </div>

                  <div className="mt-3.5 border-t border-[var(--color-border)] pt-2.5">
                    <Link
                      href={item.href}
                      className="group inline-flex min-h-10 items-center gap-1.5 font-body text-[0.6875rem] font-semibold tracking-wide text-terracotta-deep uppercase transition-colors hover:text-ink"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </GynaecologyReveal>
    </section>
  );
}
