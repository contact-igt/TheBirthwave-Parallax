import { naturalBirthJourney } from "@/content/pages/natural-birth";
import Image from "next/image";
import { NaturalBirthReveal } from "./natural-birth-reveal";
import { Button } from "@/components/ui/button";

const journeyIllustrations = [
  { src: "/images/services/birth-prep-understand-cutout.png", alt: "Expectant mother reading about pregnancy and birth." },
  { src: "/images/services/birth-prep-ask-cutout.png", alt: "Expectant mother discussing her questions with a care professional." },
  { src: "/images/services/birth-prep-explore-cutout.png", alt: "Care professional explaining birth options to an expectant mother." },
] as const;

function toSentenceCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/** Section 7: Start With A Conversation. Three steps side by side in a row,
 * with the CTA below. */
export function NaturalBirthJourney() {
  return (
    <section
      id="natural-birth-journey"
      aria-labelledby="natural-birth-journey-heading"
      className="relative isolate overflow-hidden bg-paper bg-[url('/images/natural-birth/natural-birth-approach-background-v1.png')] bg-cover bg-[position:80%_center] lg:bg-center section-pad"
    >
      <NaturalBirthReveal className="container-birthwave relative z-10">
        <p className="eyebrow text-center">{naturalBirthJourney.eyebrow}</p>
        <h2
          id="natural-birth-journey-heading"
          className="mx-auto mt-4 max-w-xl text-center text-[clamp(2rem,1.5rem+2.6vw,3.4rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
        >
          {naturalBirthJourney.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[56ch] text-center text-base leading-[var(--leading-relaxed)] text-ink-soft">{naturalBirthJourney.intro}</p>

        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          {naturalBirthJourney.steps.map((step, index) => {
            const illustration = journeyIllustrations[index % journeyIllustrations.length];

            return (
              <article key={step.number} data-service-motion-card className="h-full border-t-2 border-terracotta pt-5 text-center">
                <div className="flex h-44 items-center justify-center sm:h-48">
                  <Image
                    src={illustration.src}
                    alt={illustration.alt}
                    width={512}
                    height={512}
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 42vw, 88vw"
                    className="h-full w-full scale-95 object-contain"
                  />
                </div>
                <h3 className="mt-3 font-display text-lg! leading-[1.25] font-semibold tracking-[var(--tracking-tight)] text-ink sm:text-xl!">
                  {toSentenceCase(step.title)}
                </h3>
                <p className="mt-4 text-base leading-[var(--leading-relaxed)] text-ink-soft">{step.body}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center px-1 sm:px-0">
          <Button
            href={naturalBirthJourney.cta.href}
            variant="primary"
            className="w-full max-w-md gap-3 px-4 py-4 text-center leading-snug sm:w-auto sm:max-w-none sm:px-6 sm:py-3.5"
          >
            {naturalBirthJourney.cta.label.replace(/\s*↗$/, "")}
          </Button>
        </div>
      </NaturalBirthReveal>
    </section>
  );
}
