"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useScrollReveal } from "@/motion/scroll-scenes";
import { cx } from "@/lib/cx";

export type BirthPrepRevealMode = "gentle" | "split-left" | "split-right" | "cards" | "steps" | "preferences" | "clinician" | "gallery" | "faq" | "enquiry";

const modeClasses: Record<BirthPrepRevealMode, string> = {
  gentle: "birth-prep-reveal--gentle",
  "split-left": "birth-prep-reveal--left",
  "split-right": "birth-prep-reveal--right",
  cards: "birth-prep-reveal--cards",
  steps: "birth-prep-reveal--steps",
  preferences: "birth-prep-reveal--preferences",
  clinician: "birth-prep-reveal--clinician",
  gallery: "birth-prep-reveal--gallery",
  faq: "birth-prep-reveal--faq",
  enquiry: "birth-prep-reveal--enquiry",
};

/** One-shot, page-local reveal. Its server markup is fully visible; motion
 * styles are added only after hydration and only when motion is permitted. */
export function BirthPrepReveal({ className, children, mode = "gentle", ...attributes }: { className?: string; children: ReactNode; mode?: BirthPrepRevealMode } & HTMLAttributes<HTMLDivElement>) {
  // A threshold on the full wrapper fails for tall sections (notably the FAQ
  // and team), since the wrapper may be taller than the viewport. Trigger as
  // soon as it enters the viewport instead.
  const { ref, revealed } = useScrollReveal<HTMLDivElement>({ threshold: 0, rootMargin: "0px 0px -6% 0px" });

  return (
    <div
      ref={ref}
      {...attributes}
      data-birth-prep-reveal={mode}
      className={cx("birth-prep-reveal", modeClasses[mode], revealed && "is-revealed", className)}
    >
      {children}
      <style jsx>{`
        .birth-prep-reveal { --birth-prep-delay: 0ms; }
        @media (prefers-reduced-motion: no-preference) {
          /* Keep section movement understated; let marked cards carry the stagger. */
          .birth-prep-reveal:not(.is-revealed):not(.birth-prep-reveal--cards):not(.birth-prep-reveal--steps):not(.birth-prep-reveal--preferences):not(.birth-prep-reveal--clinician):not(.birth-prep-reveal--gallery):not(.birth-prep-reveal--faq) { opacity: 0; }
          .birth-prep-reveal--gentle:not(.is-revealed) { transform: translate3d(0, 18px, 0); }
          .birth-prep-reveal--left:not(.is-revealed) { transform: translate3d(-24px, 8px, 0); }
          .birth-prep-reveal--right:not(.is-revealed) { transform: translate3d(24px, 8px, 0); }
          .birth-prep-reveal--clinician:not(.is-revealed) { transform: translate3d(0, 18px, 0); }
          .birth-prep-reveal--faq:not(.is-revealed) { transform: translate3d(0, 16px, 0); }
          .birth-prep-reveal--enquiry:not(.is-revealed) { transform: translate3d(0, 18px, 0); }
          .birth-prep-reveal {
            transition: opacity 560ms cubic-bezier(.22,.75,.25,1), transform 680ms cubic-bezier(.22,.75,.25,1);
          }
          .birth-prep-reveal :global([data-birth-prep-item]) {
            opacity: 0;
            transform: translate3d(0, 14px, 0);
            transition: opacity 520ms cubic-bezier(.22,.75,.25,1), transform 620ms cubic-bezier(.22,.75,.25,1);
            transition-delay: calc(min(var(--birth-prep-index, 0), 5) * 65ms);
          }
          .birth-prep-reveal.is-revealed :global([data-birth-prep-item]) { opacity: 1; transform: none; }
          .birth-prep-reveal--steps :global([data-birth-prep-item]) { transform: translate3d(0, 18px, 0); transition-delay: calc(var(--birth-prep-index, 0) * 95ms); }
          .birth-prep-reveal--gallery :global([data-birth-prep-item]) { transform: translate3d(0, 12px, 0); transition-delay: calc(var(--birth-prep-index, 0) * 75ms); }
          .birth-prep-reveal--cards :global([data-birth-prep-item]) { transition-delay: calc(var(--birth-prep-index, 0) * 65ms); }
          .birth-prep-reveal--preferences :global([data-birth-prep-item]) { transform: translate3d(12px, 0, 0); transition-delay: calc(var(--birth-prep-index, 0) * 75ms); }
          .birth-prep-reveal--clinician :global([data-birth-prep-item]) { transform: translate3d(0, 12px, 0); transition-delay: calc(var(--birth-prep-index, 0) * 85ms); }
          .birth-prep-reveal--faq :global([data-birth-prep-item]) { transform: translate3d(0, 8px, 0); transition-delay: calc(min(var(--birth-prep-index, 0), 4) * 45ms); }
          .birth-prep-reveal--faq :global([data-birth-prep-item][hidden]) { display: none; }
          .birth-prep-reveal--enquiry :global([data-birth-prep-item]) { transform: translate3d(0, 12px, 0); transition-delay: calc(var(--birth-prep-index, 0) * 70ms); }
          .birth-prep-reveal--gallery :global([data-birth-prep-item] [data-birth-prep-depth]) { transform: scale(1.025); }
          .birth-prep-reveal--gallery.is-revealed :global([data-birth-prep-item] [data-birth-prep-depth]) { transform: scale(1); }
          .birth-prep-reveal--gallery :global([data-birth-prep-depth]) { transition: transform 900ms cubic-bezier(.22,.75,.25,1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .birth-prep-reveal, .birth-prep-reveal :global(*) { opacity: 1 !important; transform: none !important; transition: none !important; }
        }
        @media (prefers-reduced-motion: no-preference) and (max-width: 640px) {
          .birth-prep-reveal :global([data-birth-prep-item]) { transition-delay: calc(min(var(--birth-prep-index, 0), 3) * 45ms); }
          .birth-prep-reveal--steps :global([data-birth-prep-item]) { transform: translate3d(0, 14px, 0); }
          .birth-prep-reveal--gallery :global([data-birth-prep-item] [data-birth-prep-depth]) { transform: scale(1.015); }
        }
      `}</style>
    </div>
  );
}
