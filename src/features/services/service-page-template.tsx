import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/lucide";
import { hasDoctorProfilePage } from "@/content/doctors-content";
import type { ServiceContent } from "@/content/services-content";
import { servicesImagery } from "@/content/services-imagery";
import { CareServiceHero } from "@/components/sections/services/care-service-hero";
import { ServiceFaqSection } from "@/components/sections/services/shared/service-faq-section";
import { Button } from "@/components/ui/button";

/**
 * Renders one service's page. Editorial layout — an oversized statement,
 * a flowing highlights list between hairline rules (the same device the
 * homepage's Trust section uses), and a placeholder media panel with the
 * single-corner signature radius — deliberately not a generic feature
 * card grid or icon-box list.
 */
export function ServicePageTemplate({ service }: { service: ServiceContent }) {
  const serviceImage = servicesImagery[service.slug as keyof typeof servicesImagery];
  const words = service.name.split(" ");
  const leadLength = words[1] === "&" ? 2 : 1;
  const lead = words.slice(0, leadLength).join(" ");
  const remainingWords = words.slice(leadLength);
  const tail = remainingWords.length > 1 ? remainingWords.pop() : undefined;

  return (
    <>
      <CareServiceHero
        id={service.h1 ? `${service.slug}-hero` : undefined}
        eyebrow={service.eyebrow}
        heading={
          service.h1
            ? service.h1
            : remainingWords.length
              ? [lead, remainingWords.join(" "), tail]
              : ["", lead]
        }
        supporting={service.heroStatement}
        primaryCta={
          service.bookingCta
            ? { label: service.bookingCta.label, href: service.bookingCta.href }
            : undefined
        }
        fallbackLabel={service.media.alt}
      />
      <article className="relative [padding-block:var(--space-section)]">
        <div className="container-birthwave">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="max-w-xl text-lg leading-[var(--leading-relaxed)] text-ink-soft">
                {service.overview}
              </p>

              <ol className="mt-10 list-none border-t border-[var(--color-border)]">
                {service.highlights.map((highlight, index) => (
                  <li
                    key={highlight}
                    className="flex gap-6 border-b border-[var(--color-border)] py-6 sm:gap-8"
                  >
                    <span className="font-display shrink-0 text-lg font-semibold text-terracotta-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-lg leading-[var(--leading-relaxed)] text-ink-soft">
                      {highlight}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs bg-[linear-gradient(155deg,var(--color-paper-dim)_0%,var(--color-terracotta)_100%)]">
              {serviceImage ? (
                <>
                  <Image
                    src={serviceImage.src}
                    alt={serviceImage.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" aria-hidden="true" />
                  <p className="absolute right-4 bottom-4 rounded-xs bg-paper/90 px-2.5 py-1 font-body text-[0.6875rem] font-semibold tracking-[0.1em] text-ink-soft uppercase backdrop-blur-sm">
                    {serviceImage.alt}
                  </p>
                </>
              ) : (
                <p className="absolute right-4 bottom-4 rounded-xs bg-paper/90 px-2.5 py-1 font-body text-[0.6875rem] font-semibold tracking-[0.1em] text-ink-soft uppercase backdrop-blur-sm">
                  {service.media.alt}
                </p>
              )}
            </div>
          </div>

          {service.sections && service.sections.length > 0 ? (
            <div className="mt-16 grid gap-10 border-t border-[var(--color-border)] pt-12 md:grid-cols-2 lg:gap-16">
              {service.sections.map((section) => (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
                  <p className="eyebrow">{section.eyebrow}</p>
                  <h2 id={`${section.id}-heading`} className="mt-3 text-h3 font-semibold text-ink">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : null}

          {service.clinician || (service.logistics && !/todo/i.test(service.logistics.timings) && !/todo/i.test(service.logistics.fee)) ? (
            <div className="mt-16 grid gap-10 border-t border-[var(--color-border)] pt-12 md:grid-cols-2 lg:gap-16">
              {service.clinician ? (
                <section aria-labelledby={`${service.slug}-clinician-heading`}>
                  <p className="eyebrow">{service.clinician.eyebrow}</p>
                  <h2 id={`${service.slug}-clinician-heading`} className="mt-3 text-h3 font-semibold text-ink">
                    {service.clinician.name}
                  </h2>
                  <p className="mt-2 font-body text-base font-medium text-terracotta-deep">
                    {service.clinician.role}
                    {service.clinician.credentials ? ` · ${service.clinician.credentials}` : ""}
                  </p>
                  <p className="mt-4 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                    {service.clinician.summary}
                  </p>
                  {hasDoctorProfilePage(service.clinician.slug) ? (
                    <div className="mt-5">
                      <Link
                        href={`/doctors/${service.clinician.slug}`}
                        className="group inline-flex items-center gap-1.5 font-body text-sm font-semibold text-terracotta-deep hover:text-ink"
                      >
                        <span className="border-b border-current/40 pb-0.5 group-hover:border-current">
                          View clinician profile
                        </span>
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  ) : null}
                </section>
              ) : null}

              {service.logistics && !/todo/i.test(service.logistics.timings) && !/todo/i.test(service.logistics.fee) ? (
                <section aria-labelledby={`${service.slug}-logistics-heading`}>
                  <p className="eyebrow">{service.logistics.eyebrow}</p>
                  <h2 id={`${service.slug}-logistics-heading`} className="mt-3 text-h3 font-semibold text-ink">
                    {service.logistics.heading}
                  </h2>
                  <dl className="mt-5 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                    <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                      <dt className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-ink-soft/80 uppercase">
                        Timings
                      </dt>
                      <dd className="text-base text-ink-soft">{service.logistics.timings}</dd>
                    </div>
                    <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                      <dt className="font-body text-xs font-semibold tracking-[var(--tracking-wider)] text-ink-soft/80 uppercase">
                        Fee
                      </dt>
                      <dd className="text-base text-ink-soft">{service.logistics.fee}</dd>
                    </div>
                  </dl>
                  {service.logistics.note ? (
                    <p className="mt-4 text-sm text-ink-soft">{service.logistics.note}</p>
                  ) : null}
                </section>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>

      {service.faq ? (
        <ServiceFaqSection
          id={`${service.slug}-faq`}
          eyebrow={service.faq.eyebrow}
          heading={service.faq.heading}
          items={service.faq.items}
        />
      ) : null}

      {service.bookingCta ? (
        <section
          aria-labelledby={`${service.slug}-cta-heading`}
          className="relative border-t border-[var(--color-border)] bg-paper [padding-block:var(--space-section-sm)]"
        >
          <div className="container-birthwave flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="eyebrow">{service.bookingCta.eyebrow}</p>
              <h2 id={`${service.slug}-cta-heading`} className="mt-3 text-h3 font-semibold text-ink">
                {service.bookingCta.heading}
              </h2>
              <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                {service.bookingCta.body}
              </p>
            </div>
            <Button href={service.bookingCta.href} variant="primary">
              {service.bookingCta.label}
            </Button>
          </div>
        </section>
      ) : null}
    </>
  );
}
