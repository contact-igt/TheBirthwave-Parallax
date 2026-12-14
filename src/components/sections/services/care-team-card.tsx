import type { ComponentProps } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/ui/lucide";
import { isDoctorProfileHref } from "@/content/doctors-content";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";

type CareTeamMember = {
  name: string;
  role: string;
  credentials: string;
  bio: readonly string[];
  profileHref: string;
  photo?: ComponentProps<typeof PortraitPlaceholder>["photo"];
  pathwayHref?: string;
  pathwayLabel?: string;
};

export function CareTeamCard({
  doctor,
  index,
  objectPosition,
  portraitClassName,
  largePortrait = false,
  nameHeading: NameHeading = "h4",
  roleClassName = "",
}: {
  doctor: CareTeamMember;
  index: number;
  objectPosition?: string;
  portraitClassName?: string;
  largePortrait?: boolean;
  nameHeading?: "h3" | "h4";
  roleClassName?: string;
}) {
  const pathwayWords = (doctor.pathwayLabel ?? "").split(" ");
  const pathwayLastWord = pathwayWords.pop();
  const pathwayLeadingText = pathwayWords.join(" ");

  const showProfileLink = isDoctorProfileHref(doctor.profileHref);
  const showPathwayLink = Boolean(doctor.pathwayHref && doctor.pathwayLabel);

  return (
    <article
      className="relative flex flex-col justify-between overflow-hidden rounded-2xl rounded-tr-[2.25rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_14px_34px_-24px_rgba(36,26,23,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/55 hover:shadow-[0_18px_38px_-22px_rgba(36,26,23,0.24)] sm:p-6"
    >
      <div
        className={`grid items-start gap-6 ${largePortrait ? "sm:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]" : "sm:grid-cols-[11.5rem_1fr]"}`}
      >
        {doctor.photo && (
          <div className={`relative z-10 mx-auto sm:mx-0 sm:w-full ${largePortrait ? "w-full max-w-60" : "w-44"}`}>
            <PortraitPlaceholder
              photo={doctor.photo}
              index={index}
              shape="arch"
              corner="tr"
              accentWash
              className={portraitClassName}
              objectPosition={objectPosition}
              sizes={largePortrait ? "(min-width: 1280px) 240px, (min-width: 640px) 208px, 240px" : "(max-width: 639px) 176px, 184px"}
            />
          </div>
        )}

        <div className="min-w-0">
          <span className={`flex w-full items-center justify-center rounded-3xl bg-paper-dim px-5 py-2.5 text-center font-body text-[0.6875rem] leading-relaxed font-semibold tracking-[0.05em] text-balance text-terracotta-deep uppercase sm:inline-flex sm:w-auto sm:rounded-full sm:px-4 sm:py-1.5 sm:leading-snug ${roleClassName}`}>
            {doctor.role}
          </span>
          <NameHeading className="mt-3.5 font-display text-xl leading-snug font-semibold text-ink sm:mt-2.5">
            {doctor.name}
          </NameHeading>
          <p className="mt-0.5 font-body text-xs font-medium text-ink-soft">
            {doctor.credentials}
          </p>

          <div className="mt-3 space-y-2 border-t border-[var(--color-border)] pt-3 text-sm leading-[1.6] text-ink-soft">
            {doctor.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      {(showProfileLink || showPathwayLink) ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-[var(--color-border)] pt-4 sm:justify-between">
          {showProfileLink ? (
            <Link
              href={doctor.profileHref}
              aria-label={`View profile for ${doctor.name}`}
              className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-paper-dim px-3.5 py-2 text-center font-body text-xs font-semibold text-terracotta-deep transition-colors hover:bg-terracotta/20 sm:min-h-9 sm:w-auto"
            >
              <span>View profile</span>
              <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
            </Link>
          ) : null}
          {doctor.pathwayHref && doctor.pathwayLabel && (
            <Link
              href={doctor.pathwayHref}
              className="inline-flex min-h-10 w-full items-center justify-center rounded-full border border-sky/30 bg-[color-mix(in_srgb,var(--color-sky)_8%,var(--color-paper))] px-3 py-2 text-center font-body text-[0.6875rem] leading-snug font-semibold text-sky-deep transition-colors hover:border-sky/55 hover:bg-[color-mix(in_srgb,var(--color-sky)_14%,var(--color-paper))] sm:min-h-9 sm:w-auto sm:px-3.5 sm:text-xs"
            >
              <span className="min-w-0 text-balance">
                {pathwayLeadingText ? `${pathwayLeadingText} ` : ""}
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span>{pathwayLastWord}</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                </span>
              </span>
            </Link>
          )}
        </div>
      ) : null}
    </article>
  );
}
