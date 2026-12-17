import { CareServiceHero } from "@/components/sections/services/care-service-hero";
import { naturalBirthHero, naturalBirthImagery } from "@/content/pages/natural-birth";

export function NaturalBirthHero() {
  const image = naturalBirthImagery.hero;

  return (
    <CareServiceHero
      id="natural-birth-hero"
      eyebrow={naturalBirthHero.eyebrow}
      heading={naturalBirthHero.heading}
      seoH1={naturalBirthHero.seoH1}
      supporting={naturalBirthHero.supportingHeadline}
      body={naturalBirthHero.body}
      noteLink={naturalBirthHero.noteLink}
      primaryCta={naturalBirthHero.primaryCta}
      secondaryCta={naturalBirthHero.secondaryCta}
      image={{ src: image.src, alt: image.alt, focalPoint: image.focalPoint }}
    />
  );
}
