import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { isDoctorProfileHref } from "@/content/doctors-content";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
import type { ComponentProps } from "react";
import styles from "./clinician-spotlight.module.css";

type ClinicianSpotlightProps = {
  headingId: string;
  eyebrow: string;
  heading: string;
  intro: string;
  note: string;
  primaryButtonClassName: string;
  lead: {
    name: string;
    role: string;
    credentials: string;
    bio: readonly string[];
    photo?: ComponentProps<typeof PortraitPlaceholder>["photo"];
    cta: { label: string; href: string };
    profileHref: string;
  };
};

export function ClinicianSpotlight({
  headingId,
  eyebrow,
  heading,
  intro,
  note,
  primaryButtonClassName,
  lead,
}: ClinicianSpotlightProps) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
      <div className="max-w-md">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="h-px w-6 bg-terracotta" />
          <p className="eyebrow">{eyebrow}</p>
        </div>
        <h2
          id={headingId}
          className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.5rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
        >
          {heading}
        </h2>
        <p className="mt-3 text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem]">
          {intro}
        </p>
        <p className="mt-4 border-l-2 border-terracotta/55 pl-3.5 text-xs leading-relaxed text-ink-soft sm:text-sm">
          {note}
        </p>
      </div>

      <article className="relative overflow-hidden rounded-2xl rounded-tr-[2.75rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_18px_42px_-28px_rgba(36,26,23,0.2)] sm:p-6">
        <div className="grid items-center gap-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6 xl:grid-cols-[16rem_minmax(0,1fr)]">
          {lead.photo && (
            <div className="mx-auto w-full max-w-64 sm:mx-0">
              <PortraitPlaceholder
                photo={lead.photo}
                shape="arch"
                sizes="(min-width: 1280px) 256px, (min-width: 640px) 208px, 256px"
              />
            </div>
          )}

          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full bg-terracotta/15 px-3 py-1 font-body text-[0.6875rem] font-semibold tracking-[0.06em] uppercase text-terracotta-deep">
              {lead.role}
            </span>

            <h3 className={`mt-2.5 font-display text-xl font-semibold text-ink sm:text-2xl ${styles.featuredClinicianName}`}>
              {lead.name}
            </h3>

            <p className="mt-1 font-body text-xs font-medium text-ink-soft">
              {lead.credentials}
            </p>

            <div className="mt-3.5 space-y-2 border-t border-[var(--color-border)] pt-3.5 text-[0.84rem] leading-[1.62] text-ink-soft">
              {lead.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link href={lead.cta.href} className={`${primaryButtonClassName} w-full text-center sm:w-auto`}>
                <span>{lead.cta.label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
              {isDoctorProfileHref(lead.profileHref) ? (
                <Link
                  href={lead.profileHref}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-paper-dim px-4 py-2.5 font-body text-xs font-semibold text-terracotta-deep transition-colors hover:bg-terracotta/20 sm:w-auto"
                >
                  <span>View profile</span>
                  <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
