import { CareServiceHero } from "@/components/sections/services/care-service-hero";
import { fertilityHero, fertilityImagery } from "@/content/pages/fertility-preconception";

export function FertilityHero() {
  const image = fertilityImagery.hero;

  return (
    <CareServiceHero
      id="fertility-hero"
      eyebrow={fertilityHero.eyebrow}
      heading={fertilityHero.heading}
      seoH1={fertilityHero.seoH1}
      supporting={fertilityHero.supportingLine}
      body={fertilityHero.body}
      primaryCta={fertilityHero.primaryCta}
      secondaryCta={fertilityHero.secondaryCta}
      image={{ src: image.src, alt: image.alt, objectPosition: image.objectPosition }}
      disclosure=""
      location={`${fertilityHero.location} · ${fertilityHero.locationNote}`}
      scrollMotion
    />
  );
}
