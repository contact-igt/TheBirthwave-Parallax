import Image from "next/image";
import { ServiceFaqSection } from "../shared/service-faq-section";
import { normalBirthCareTeam, normalBirthArrangements, normalBirthFaq } from "@/content/normal-birth-delivery-landing-content";
import { normalBirthImagery } from "@/content/normal-birth-delivery-imagery";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { doctors, hasDoctorProfilePage } from "@/content/doctors-content";
import { NormalBirthReveal } from "./normal-birth-delivery-reveal";

export function NormalBirthCareTeam() {
  const { eyebrow, heading, doctorSlug, credentials, paragraphs, approach, closingStatement, primaryCta, secondaryCtaLabel, footnote } = normalBirthCareTeam;
  const doctor = doctors.find(({ slug }) => slug === doctorSlug);
  if (!doctor) return null;

  return (
    <section
      id="nbd-care-team"
      aria-labelledby="nbd-care-team-heading"
      className="relative isolate border-t border-[var(--color-border)] bg-paper section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[38rem] bg-[url('/images/services/normal-birth-care-team-background-v1.webp')] bg-top bg-no-repeat bg-size-[auto_38rem] opacity-30 mask-[linear-gradient(to_bottom,black_45%,transparent)] lg:max-h-[64rem] lg:bg-size-[100%_auto] lg:opacity-60"
      />
      <div className="container-birthwave grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:items-start lg:gap-16">
        <div className="order-2 w-full max-w-sm lg:order-1">
          <PortraitPlaceholder photo={doctor.photo} index={0} className="w-full" />
        </div>

        <div className="order-1 max-w-xl lg:order-2">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="nbd-care-team-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {heading}
          </h2>
          <h3 className="mt-6 text-xl font-semibold text-ink">{doctor.name}</h3>
          <div className="mt-2 space-y-1 text-sm font-semibold text-ink-soft">
            <p>{doctor.role}</p>
            <p>{credentials}</p>
          </div>
          <div className="mt-5 space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>

        <div className="order-3 min-w-0 rounded-3xl border border-terracotta/20 bg-terracotta/5 px-5 py-8 text-center shadow-sm sm:px-10 sm:py-12 lg:col-span-full">
          <h3 className="text-xl font-semibold text-ink">{approach.heading}</h3>
          <div className="mx-auto mt-4 max-w-[68ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
            {approach.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="text-ink"><strong>{closingStatement}</strong></p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Button href={primaryCta.href} variant="primary" className="max-w-full whitespace-normal">{primaryCta.label}</Button>
            {hasDoctorProfilePage(doctor.slug) ? (
              <CtaLink href={`/doctors/${doctor.slug}`}>{secondaryCtaLabel}</CtaLink>
            ) : null}
          </div>
          <p className="mx-auto mt-4 text-center text-sm italic text-ink-soft">{footnote}</p>
        </div>
      </div>
    </section>
  );
}

/**
 * Section 8 — Delivery Arrangements. Every field is a confirmed-pending
 * placeholder (see the content file's own comment); the consultation
 * location and the delivery facility are explicitly called out as
 * possibly-different places rather than left ambiguous. No photograph
 * implies a real delivery facility — the shared `MediaPlaceholder` stands
 * in until one is confirmed.
 */
export function NormalBirthArrangements() {
  return (
    <section
      id="nbd-arrangements"
      aria-labelledby="nbd-arrangements-heading"
      className="relative isolate bg-[var(--nbd-rose-wash)] section-pad"
    >
      <NormalBirthReveal className="container-birthwave grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
        <Image
          src="/images/web-ready/doctor-hero.jpg"
          alt="A Birthwave clinician ready to discuss delivery arrangements with a patient."
          width={1200}
          height={1500}
          className="aspect-[4/5] w-full rounded-[var(--radius-md)] object-cover"
          sizes="(max-width: 1023px) 92vw, 520px"
        />

        <div>
          <p className="eyebrow">{normalBirthArrangements.eyebrow}</p>
          <h2 id="nbd-arrangements-heading" className="mt-4 text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
            {normalBirthArrangements.heading}
          </h2>
          <p className="mt-4 max-w-[52ch] text-base leading-[var(--leading-relaxed)] text-ink-soft">{normalBirthArrangements.intro}</p>

          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {normalBirthArrangements.info.map((item) => (
              <div key={item.label}>
                <strong className="block font-body text-sm font-semibold text-ink">{item.label}</strong>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </NormalBirthReveal>
    </section>
  );
}

export function NormalBirthFaq() {
  return (
    <ServiceFaqSection
      id="nbd-faq"
      eyebrow={normalBirthFaq.eyebrow}
      heading={normalBirthFaq.heading}
      items={normalBirthFaq.items}
      media={normalBirthImagery.faq}
    />
  );
}

