import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { PortraitPlaceholder } from "@/components/ui/portrait-placeholder";
import { doctors, getDoctorBySlug, hasDoctorProfilePage } from "@/content/doctors-content";
import { newbornClinician } from "@/content/pages/newborn-pediatric-care";

export function NewbornClinician() {
  const doctor = getDoctorBySlug(newbornClinician.doctorSlug);
  if (!doctor) return null;
  const doctorIndex = doctors.findIndex((entry) => entry.slug === doctor.slug);

  return (
    <section
      id="newborn-clinician"
      aria-labelledby="newborn-clinician-heading"
      className="relative isolate scroll-mt-[var(--header-height)] border-t border-[var(--color-border)] bg-paper section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[url('/images/services/newborn-clinician-decor-v1.webp')] bg-cover bg-top-right opacity-50 [mask-image:linear-gradient(black_25%,transparent)] lg:h-[42rem] lg:opacity-70"
      />
      <div className="container-birthwave">
        <p className="eyebrow">{newbornClinician.eyebrow}</p>
        <h2 id="newborn-clinician-heading" className="mt-4 max-w-3xl text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink">
          {newbornClinician.heading}
        </h2>

        <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-12">
          <PortraitPlaceholder photo={doctor.photo} index={doctorIndex} className="w-full max-w-sm" sizes="(max-width: 420px) 92vw, 384px" />

          <div className="min-w-0">
            <h3 className="text-2xl! leading-tight! text-ink sm:text-3xl!">{doctor.name}</h3>
            <p className="mt-2 text-base font-semibold text-ink">{doctor.role}</p>
            {doctor.credentials && <p className="mt-1 text-base font-semibold text-ink-soft">{doctor.credentials}</p>}

            <div className="mt-5 max-w-[62ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
              {newbornClinician.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <div className="mt-6 border-t border-[var(--color-border)] pt-6">
              <h3 className="text-xl! leading-tight! text-ink sm:text-2xl!">{newbornClinician.careHeading}</h3>
              <div className="mt-3 max-w-[62ch] space-y-3 text-base leading-[var(--leading-relaxed)] text-ink-soft">
                {newbornClinician.careParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href={newbornClinician.bookHref}>{newbornClinician.bookLabel}</Button>
              {hasDoctorProfilePage(doctor.slug) ? (
                <CtaLink href={`/doctors/${doctor.slug}`}>{newbornClinician.profileLabel}</CtaLink>
              ) : null}
            </div>
            <p className="mt-4 text-sm text-ink-soft italic">{newbornClinician.availabilityNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
