import { Button } from "@/components/ui/button";
import { doctorsEnquiryForm } from "@/content/doctors-content";
import { DOCTORS_SURFACE_TONED } from "@/components/sections/doctors/doctors-surfaces";

/**
 * Closing consultation CTA section on `/doctors`: replaces the inline form
 * with a short guiding sentence and a single "Book a consultation" link to `/contact`.
 */
export function DoctorsEnquiryFormSection() {
  return (
    <section
      id="doctors-enquiry"
      aria-labelledby="doctors-enquiry-heading"
      className={`relative isolate overflow-hidden section-pad ${DOCTORS_SURFACE_TONED}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(120% 100% at 85% 15%, color-mix(in srgb, var(--color-terracotta) 8%, transparent) 0%, transparent 65%)",
        }}
      />
      <div className="container-birthwave relative">
        <div className="max-w-2xl">
          <p className="eyebrow">{doctorsEnquiryForm.eyebrow}</p>
          <h2
            id="doctors-enquiry-heading"
            className="mt-4 text-[clamp(2.1rem,1.6rem+2.2vw,3rem)] leading-[1.08] font-semibold tracking-[var(--tracking-tight)] text-ink"
          >
            {doctorsEnquiryForm.headingLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-5 text-lg leading-[var(--leading-relaxed)] text-ink-soft">
            {doctorsEnquiryForm.supporting}
          </p>
          <div className="mt-7">
            <Button href={doctorsEnquiryForm.cta.href} variant="primary">
              {doctorsEnquiryForm.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
