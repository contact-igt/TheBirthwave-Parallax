import { NormalBirthHero } from "./normal-birth-delivery-hero";
import { ServicePageMotion } from "../service-page-motion";
import { NormalBirthIntro } from "./normal-birth-delivery-intro";
import { NormalBirthOptions } from "./normal-birth-delivery-options";
import { NormalBirthPreparation } from "./normal-birth-delivery-preparation";
import { NormalBirthLabour } from "./normal-birth-delivery-labour";
import { NormalBirthComfort } from "./normal-birth-delivery-comfort";
import { NormalBirthMedicalSupport } from "./normal-birth-delivery-medical-support";
import { NormalBirthDeliveryPlan } from "./normal-birth-delivery-plan";
import { NormalBirthWarningSigns } from "./normal-birth-delivery-warning-signs";
import { NormalBirthFirstHours } from "./normal-birth-delivery-first-hours";
import { NormalBirthConsultation } from "./normal-birth-delivery-consultation";
import { NormalBirthCareTeam, NormalBirthFaq } from "./normal-birth-delivery-info-sections";
import { NormalBirthEnquiry, NormalBirthMobileEnquiryBar } from "./normal-birth-delivery-enquiry";
import { NormalBirthRelatedCare } from "./normal-birth-delivery-related-care";

export function NormalBirthDeliveryLandingPage() {
  return (
    <div data-service-motion="normal-birth-delivery">
      <ServicePageMotion page="normal-birth-delivery" hero="normal-birth-hero" />
      <noscript>
        <style>{`.normal-birth-reveal{opacity:1 !important;transform:none !important}`}</style>
      </noscript>
      <NormalBirthHero />
      <NormalBirthIntro />
      <NormalBirthOptions />
      <NormalBirthPreparation />
      <NormalBirthLabour />
      <NormalBirthComfort />
      <NormalBirthMedicalSupport />
      <NormalBirthDeliveryPlan />
      <NormalBirthWarningSigns />
      <NormalBirthFirstHours />
      <NormalBirthConsultation />
      <NormalBirthCareTeam />
      <NormalBirthFaq />
      <NormalBirthEnquiry />
      <NormalBirthRelatedCare />
      <NormalBirthMobileEnquiryBar />
    </div>
  );
}
