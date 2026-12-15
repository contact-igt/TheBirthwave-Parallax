import { CareServiceHero } from "@/components/sections/services/care-service-hero";
import { newbornHero, newbornImagery } from "@/content/pages/newborn-pediatric-care";

export function NewbornHero() {
  const image = newbornImagery.hero;

  return (
    <CareServiceHero
      id="newborn-hero"
      eyebrow={newbornHero.eyebrow}
      heading={newbornHero.heading}
      supporting={newbornHero.supportingHeadline}
      body={newbornHero.body}
      primaryCta={newbornHero.primaryCta}
      secondaryCta={newbornHero.secondaryCta}
      location={newbornHero.location}
      image={{
        src: image.src,
        alt: image.alt,
        focalPoint: image.focalPoint,
        frameSizeClassName: "aspect-[5/4] sm:aspect-[7/6] lg:aspect-auto lg:h-[clamp(31rem,calc(100dvh-10rem),42rem)]",
      }}
      scrollMotion
      disclosure=""
    />
  );
}
