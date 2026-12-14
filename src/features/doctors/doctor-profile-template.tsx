import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/lucide";
import type { DoctorContent } from "@/content/doctors-content";
import { getServiceBySlug } from "@/content/services-content";
import { HIDDEN_SERVICE_SLUGS } from "@/content/nav-care-content";
import { isIndexableServiceSlug } from "@/lib/service-indexing-policy";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
import { Button } from "@/components/ui/button";
import { AwardsSection } from "@/components/sections/awards/awards-section";

/**
 * Renders one team member's profile — the shared template every
 * `/doctors/[slug]` page uses. Doctor data + image placeholder grid
 * pass: now reads the confirmed roster's fuller shape (qualification,
 * special focus, care areas, related care, a portrait placeholder) and
 * renders every one of those sections CONDITIONALLY — a field this
 * person's own entry doesn't confirm (most don't have `bio`; several
 * don't have `credentials`) is simply omitted, never replaced with
 * filler copy like "information coming soon."
 */
export function DoctorProfileTemplate({ doctor }: { doctor: DoctorContent }) {
  const relatedServices = (doctor.relatedCareSlugs ?? [])
    .map((slug) => getServiceBySlug(slug))
    .filter(
      (service): service is NonNullable<typeof service> =>
        service !== undefined &&
        !HIDDEN_SERVICE_SLUGS.has(service.slug) &&
        (service.slug !== "prenatal-yoga-chennai" || isIndexableServiceSlug(service.slug)),
    );

  const qualifications = doctor.qualifications ?? doctor.credentials;
  const yearsInPractice = doctor.yearsInPractice ?? doctor.experience;
  const hasMetadataRows = Boolean(
    yearsInPractice ||
      (doctor.conditionsTreated && doctor.conditionsTreated.length > 0) ||
      (doctor.languages && doctor.languages.length > 0) ||
      (doctor.hospitals && doctor.hospitals.length > 0),
  );

  return (
    <article className="relative [padding-block-start:calc(var(--header-height)+var(--space-section))] [padding-block-end:var(--space-section)]">
      <div className="container-birthwave">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          <PortraitPlaceholder photo={doctor.photo} corner="tr" objectPosition={doctor.photoPosition} />

          <div className="max-w-xl">
            <p className="eyebrow">{doctor.role}</p>
            <h1 className="mt-4 text-display font-semibold text-ink">{doctor.name}</h1>
            {qualifications ? <p className="mt-3 text-lg font-medium text-terracotta-deep">{qualifications}</p> : null}
            {doctor.specialFocus ? <p className="mt-2 text-base text-ink-soft">{doctor.specialFocus}</p> : null}
            {doctor.slug === "dr-santoshi-nandigam" ? (
              <AwardsSection recipient={doctor.name} variant="inline" />
            ) : null}

            {doctor.careAreas && doctor.careAreas.length > 0 ? (
              <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                {doctor.careAreas.map((area, i) => (
                  <li key={area} className="flex items-center gap-3">
                    {i > 0 ? (
                      <span aria-hidden="true" className="text-ink-soft/40">
                        /
                      </span>
                    ) : null}
                    <span className="font-body text-sm font-semibold tracking-[var(--tracking-wider)] text-terracotta-deep uppercase">
                      {area}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            {doctor.bio ? <p className="mt-8 text-lg leading-[var(--leading-relaxed)] text-ink-soft">{doctor.bio}</p> : null}

            {hasMetadataRows ? (
              <dl className="mt-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {yearsInPractice ? (
                  <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
                    <dt className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-ink-soft/80 uppercase">
                      Years in Practice
                    </dt>
                    <dd className="font-body text-base text-ink">{yearsInPractice}</dd>
                  </div>
                ) : null}
                {doctor.conditionsTreated && doctor.conditionsTreated.length > 0 ? (
                  <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
                    <dt className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-ink-soft/80 uppercase">
                      Conditions &amp; Focus
                    </dt>
                    <dd className="font-body text-base text-ink">
                      <ul className="space-y-1">
                        {doctor.conditionsTreated.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ) : null}
                {doctor.languages && doctor.languages.length > 0 ? (
                  <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
                    <dt className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-ink-soft/80 uppercase">
                      Languages
                    </dt>
                    <dd className="font-body text-base text-ink">{doctor.languages.join(", ")}</dd>
                  </div>
                ) : null}
                {doctor.hospitals && doctor.hospitals.length > 0 ? (
                  <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
                    <dt className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-ink-soft/80 uppercase">
                      Hospitals
                    </dt>
                    <dd className="font-body text-base text-ink">{doctor.hospitals.join(", ")}</dd>
                  </div>
                ) : null}
              </dl>
            ) : null}

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/contact#contact-form" variant="primary">
                Book an Appointment
              </Button>
            </div>

            {relatedServices.length > 0 ? (
              <div className="mt-12 border-t border-[var(--color-border)] pt-8">
                <p className="font-body text-sm font-semibold tracking-[var(--tracking-wider)] text-ink-soft/70 uppercase">
                  Related Care
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {relatedServices.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-1.5 font-body text-base font-semibold text-terracotta-deep transition-colors duration-[var(--duration-fast)] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus-ring)]"
                      >
                        <span className="border-b border-current/40 pb-0.5 group-hover:border-current">{service.name}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-signature)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
