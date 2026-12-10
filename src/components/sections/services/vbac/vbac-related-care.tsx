import { vbacRelatedCare } from "@/content/pages/vbac";
import { ServiceRelatedCare } from "../shared/service-related-care";
import { VbacReveal } from "./vbac-reveal";
import styles from "../shared/service-related-care.module.css";

export function VbacRelatedCare() {
  return (
    <ServiceRelatedCare
      id="vbac-related-care"
      eyebrow={vbacRelatedCare.eyebrow}
      heading={vbacRelatedCare.heading}
      services={vbacRelatedCare.services.map((service, index) => ({
        ...service,
        title: service.title.replace(/\s*↗$/, ""),
        description: `${String(index + 1).padStart(2, "0")}  ·  ${service.description}`,
      }))}
      Reveal={VbacReveal}
    />
  );
}
