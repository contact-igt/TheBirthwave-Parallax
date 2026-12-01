import { AlertTriangle, PhoneCall } from "lucide-react";
import { postpartumSafety } from "@/content/pages/postpartum-care";
import { PostpartumReveal } from "./postpartum-care-reveal";
import styles from "./postpartum-page.module.css";

/**
 * Section 08 — Knowing When to Seek Medical Help ("Your Safety Matters").
 */
export function PostpartumSafety() {
  return (
    <section
      id="postpartum-safety"
      aria-labelledby="postpartum-safety-heading"
      className={`relative isolate border-t border-[var(--color-border)] bg-[var(--pp-band-coral)] ${styles.sectionCompact}`}
    >
      <PostpartumReveal className="container-birthwave">
        <div className="max-w-2xl">
          <p className="eyebrow">{postpartumSafety.eyebrow}</p>
          <h2
            id="postpartum-safety-heading"
            className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.55rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {postpartumSafety.heading}
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
            {postpartumSafety.intro}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-coral/45 bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-coral/15 text-terracotta-deep"
              >
                <AlertTriangle className="size-4" strokeWidth={1.75} />
              </span>
              <h3 className="font-display text-lg font-semibold text-ink">
                {postpartumSafety.emergencyHeading}
              </h3>
            </div>

            <ul className="mt-4 space-y-2.5">
              {postpartumSafety.emergencyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-[1.58] text-ink-soft">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-coral"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-paper-dim text-terracotta-deep"
              >
                <PhoneCall className="size-4" strokeWidth={1.75} />
              </span>
              <h3 className="font-display text-lg font-semibold text-ink">
                {postpartumSafety.promptHeading}
              </h3>
            </div>

            <ul className="mt-4 space-y-2.5">
              {postpartumSafety.promptPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-[1.58] text-ink-soft">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta-deep"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-5 grid gap-2 border-l-2 border-coral pl-4 text-xs leading-[1.6] text-ink-soft sm:text-sm">
          {postpartumSafety.notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </PostpartumReveal>
    </section>
  );
}
