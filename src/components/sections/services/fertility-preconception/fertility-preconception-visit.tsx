import {
  Baby,
  CalendarDays,
  ClipboardList,
  FileText,
  MapPin,
  MessageCircleQuestionMark,
  Pill,
  UsersRound,
} from "@/components/ui/lucide";
import { fertilityVisit } from "@/content/pages/fertility-preconception";
import { AnimatedContent } from "@/components/ui/animations/animated-content";
import { Button } from "@/components/ui/button";
import { cx } from "@/lib/cx";
import styles from "./fertility-preconception.module.css";

const checklistIcons = [
  FileText,
  CalendarDays,
  Pill,
  Baby,
  MessageCircleQuestionMark,
  UsersRound,
];

/**
 * Section 8 — Before You Visit.
 * Practical preparation checklist and clinic location details.
 */
export function FertilityVisit() {
  return (
    <section id="fertility-practical" aria-labelledby="fertility-practical-heading" className="relative isolate scroll-mt-[var(--header-height)] bg-paper section-pad">
      <div className="container-birthwave grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="max-w-md">
          <p className="eyebrow">{fertilityVisit.eyebrow}</p>
          <h2 id="fertility-practical-heading" className={cx(styles.display, styles.h2, "mt-4")}>
            {fertilityVisit.heading}
          </h2>

          <div className="mt-8 rounded-2xl border border-[var(--color-border)] bg-paper/75 p-5 sm:p-6">
            <p className="flex items-center gap-2 font-body text-sm font-semibold text-ink">
              <MapPin aria-hidden="true" className="size-4 text-terracotta-deep" />
              {fertilityVisit.locationLabel}
            </p>
            <p className="mt-2 text-base font-semibold text-ink">{fertilityVisit.clinicName}</p>
            <address className="mt-1 text-sm leading-relaxed text-ink-soft not-italic">
              {fertilityVisit.clinicAddress}
            </address>
            <p className="mt-1 text-sm text-ink-soft">{fertilityVisit.clinicNote}</p>
          </div>

          <div className="mt-8">
            <Button href={fertilityVisit.cta.href} variant="primary">
              {fertilityVisit.cta.label}
            </Button>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-ink">{fertilityVisit.checklistLabel}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {fertilityVisit.items.map((item, index) => {
              const Icon = checklistIcons[index] ?? ClipboardList;
              return (
              <li key={item.label} className="group relative isolate overflow-hidden rounded-2xl border border-[var(--color-border)] bg-paper/80 p-4 shadow-[0_1px_2px_color-mix(in_srgb,var(--color-ink)_4%,transparent)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-terracotta/55 hover:bg-paper hover:shadow-[0_18px_38px_color-mix(in_srgb,var(--color-terracotta)_18%,transparent)] motion-reduce:transform-none motion-reduce:transition-none sm:p-5">
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-5 left-0 w-1 origin-center scale-y-0 rounded-r-full bg-terracotta transition-transform duration-300 ease-out group-hover:scale-y-100 motion-reduce:transition-none" />
                <AnimatedContent distance={14} duration={0.5} ease="power2.out" threshold={0.08} className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-[var(--fertility-tint)] text-terracotta-deep transition-[background-color,color,transform,box-shadow] duration-300 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-[var(--color-on-brand)] group-hover:shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-terracotta)_16%,transparent)] motion-reduce:transform-none motion-reduce:transition-none">
                    <Icon aria-hidden="true" className="size-[1.125rem]" />
                  </span>
                  <div>
                    <p className="font-body text-sm font-semibold leading-snug text-ink">{item.label}</p>
                    <p className="mt-1.5 text-sm leading-[var(--leading-relaxed)] text-ink-soft">{item.text}</p>
                  </div>
                </AnimatedContent>
              </li>
              );
            })}
          </ul>
          <aside className="mt-5 flex max-w-3xl items-start gap-3.5 rounded-2xl border border-terracotta/25 bg-[var(--fertility-tint)] p-4 sm:p-5" aria-label="A note about your appointment">
            <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-paper text-terracotta-deep">
              <MessageCircleQuestionMark aria-hidden="true" className="size-[1.125rem]" />
            </span>
            <p className="text-sm leading-[var(--leading-relaxed)] text-ink-soft">{fertilityVisit.closing}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
