import { normalBirthRelatedCare } from "@/content/normal-birth-delivery-landing-content";
import { getServiceBySlug } from "@/content/services-content";
import { ServiceRelatedCare } from "../shared/service-related-care";
import { NormalBirthReveal } from "./normal-birth-delivery-reveal";

export function NormalBirthRelatedCare() {
  const relatedServices = normalBirthRelatedCare.slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((service) => service !== undefined)
    .map((service) => ({
      title: service.name,
      description: service.shortDescription,
      href: `/services/${service.slug}`,
    }));

  return (
    <ServiceRelatedCare
      id="nbd-related-care"
      eyebrow={normalBirthRelatedCare.eyebrow}
      heading={normalBirthRelatedCare.heading}
      description={normalBirthRelatedCare.note}
      services={relatedServices}
      Reveal={NormalBirthReveal}
      carousel
      cta={{ label: "View All Services", href: "/services" }}
    />
  );
}
