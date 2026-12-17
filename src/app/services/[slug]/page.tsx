import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { ServicePageTemplate } from "@/features/services/service-page-template";
import { services, getServiceBySlug } from "@/content/services-content";
import { HIDDEN_SERVICE_SLUGS } from "@/content/nav-care-content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { getServiceVideos } from "@/content/service-videos";
import { isIndexableServiceSlug } from "@/lib/service-indexing-policy";
import { PregnancyAntenatalLandingPage } from "@/components/sections/services/pregnancy-antenatal/pregnancy-antenatal-landing-page";
import { BirthPreparationLandingPage } from "@/components/sections/services/birth-preparation/birth-preparation-landing-page";
import { NormalBirthDeliveryLandingPage } from "@/components/sections/services/normal-birth-delivery/normal-birth-delivery-landing-page";
import { VbacLandingPage } from "@/components/sections/services/vbac/vbac-landing-page";
import { FertilityPreconceptionLandingPage } from "@/components/sections/services/fertility-preconception/fertility-preconception-landing-page";
import { VaginismusLandingPage } from "@/components/sections/services/vaginismus/vaginismus-landing-page";
import { GynaecologyLandingPage } from "@/components/sections/services/gynaecology/gynaecology-landing-page";
import { LactationLandingPage } from "@/components/sections/services/lactation/lactation-landing-page";
import { PostpartumLandingPage } from "@/components/sections/services/postpartum-care/postpartum-care-landing-page";
import { NutritionLandingPage } from "@/components/sections/services/nutrition-emotional-wellbeing/nutrition-emotional-wellbeing-landing-page";
import { NewbornLandingPage } from "@/components/sections/services/newborn-pediatric-care/newborn-pediatric-care-landing-page";
import { NaturalBirthLandingPage } from "@/components/sections/services/natural-birth/natural-birth-landing-page";
import { CaesareanBirthLandingPage } from "@/components/sections/services/caesarean-birth/caesarean-birth-landing-page";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbStructuredData,
  faqStructuredData,
  serviceStructuredData,
  videoObjectStructuredData,
} from "@/lib/structured-data";
import { fertilityFaq } from "@/content/pages/fertility-preconception";
import { gynaecologyFaq } from "@/content/pages/gynaecology";
import { lactationFaq } from "@/content/pages/lactation";
import { nutritionFaq } from "@/content/pages/nutrition-emotional-wellbeing";
import { postpartumFaq } from "@/content/pages/postpartum-care";
import { vaginismusFaq } from "@/content/pages/vaginismus";
import { pregnancyLandingFaq } from "@/content/pregnancy-antenatal-landing-content";
import { birthPrepFaq } from "@/content/birth-preparation-landing-content";
import { normalBirthFaq as normalBirthDeliveryFaq } from "@/content/normal-birth-delivery-landing-content";
import { naturalBirthFaq } from "@/content/pages/natural-birth";
import { caesareanBirthFaq } from "@/content/pages/caesarean-birth";
import { vbacFaq } from "@/content/pages/vbac";

const DEDICATED_LANDING_TITLES: Record<string, string> = {
  "normal-birth-delivery": "Normal Delivery in Chennai | The Birthwave",
  "natural-birth": "Natural (Low-Intervention) Birth in Chennai | The Birthwave",
  vbac: "VBAC in Chennai: Birth After Caesarean | The Birthwave",
  gynaecology: "Gynaecologist in Nungambakkam, Chennai | The Birthwave",
  "pregnancy-antenatal-care": "Antenatal Care in Chennai | The Birthwave",
  "birth-preparation": "Childbirth Preparation Classes in Chennai | The Birthwave",
  "fertility-preconception": "Fertility Care in Nungambakkam, Chennai | The Birthwave",
  "caesarean-birth": "C-Section Delivery in Chennai | The Birthwave",
  vaginismus: "Vaginismus Treatment in Chennai | The Birthwave",
  "prenatal-yoga-chennai": "Prenatal Yoga Classes in Chennai | The Birthwave",
};

function getServiceTitle(service: (typeof services)[number]): string {
  return DEDICATED_LANDING_TITLES[service.slug] ?? `${service.name} | The Birthwave Chennai`;
}

/** Fuller, ad-relevant meta descriptions for dedicated landing pages,
 * consistent with each page's own confirmed content — not the shared
 * template's generic fallback. Every other slug's metadata is unchanged. */
const DEDICATED_LANDING_DESCRIPTIONS: Record<string, string> = {
  "pregnancy-antenatal-care":
    "Antenatal care at The Birthwave in Nungambakkam, Chennai. Obstetric consultations, pregnancy scans, nutrition, wellbeing support and birth preparation.",
  "birth-preparation":
    "Explore childbirth education and birth-planning conversations at The Birthwave. Learn what to expect and enquire about available preparation sessions.",
  "normal-birth-delivery":
    "Explore normal delivery care at The Birthwave in Nungambakkam, Chennai. Discuss vaginal birth, labour support, pain relief and delivery planning.",
  vbac: "Explore questions to discuss when considering a vaginal birth after a previous caesarean. Enquire about a VBAC consultation at The Birthwave.",
  "fertility-preconception":
    "Planning pregnancy or looking for fertility guidance? Explore The Birthwave's Fertility & Preconception consultation pathway and discuss your health, questions and next steps.",
  vaginismus:
    "Experiencing difficulty or discomfort with penetration or intimate examinations? Explore The Birthwave's Vaginismus & Intimate Wellness consultation pathway and begin with a private, respectful conversation.",
  gynaecology:
    "Explore The Birthwave's Gynaecology & Women's Wellness consultations. Discuss reproductive-health concerns, changes or questions and understand your next step.",
  lactation:
    "Get lactation and breastfeeding support at The Birthwave. Ask feeding questions, understand your concerns and plan your next step with guidance.",
  "postpartum-care":
    "Explore The Birthwave's postpartum recovery care. Discuss changes after birth, ask recovery questions and understand what support may be appropriate next.",
  "nutrition-emotional-wellbeing":
    "Explore The Birthwave's nutrition and emotional well-being support. Discuss nourishment, energy, emotional adjustment and the next step in your care.",
  "newborn-pediatric-care":
    "Explore The Birthwave's newborn and pediatric care. Bring questions about your baby or child's health, feeding or development and understand the next step.",
  // This entry uses the now-approved "The Birthwave" spelling.
  "natural-birth":
    "Explore The Birthwave's Natural Birth support. Discuss birth preferences, preparation and care options while planning for flexibility if circumstances change.",
  "caesarean-birth":
    "Explore The Birthwave's Caesarean Birth and delivery care. Understand the procedure, preparation, birth preferences, recovery and postpartum support.",
  "prenatal-yoga-chennai":
    "Guided prenatal yoga classes in Chennai with Dr. Amudha Varshini at The Birthwave. Trimester-safe movement, breathing and birth preparation.",
};

function getServiceDescription(service: (typeof services)[number]): string {
  return DEDICATED_LANDING_DESCRIPTIONS[service.slug] ?? service.shortDescription;
}

const SERVICE_FAQ_ITEMS: Record<string, ReadonlyArray<{ question: string; answer: string }>> = {
  gynaecology: gynaecologyFaq.items,
  "nutrition-emotional-wellbeing": nutritionFaq.items,
  "postpartum-care": postpartumFaq.items,
  lactation: lactationFaq.items,
  "fertility-preconception": fertilityFaq.items,
  vaginismus: vaginismusFaq.items,
  "pregnancy-antenatal-care": pregnancyLandingFaq.items,
  "birth-preparation": birthPrepFaq.items,
  "normal-birth-delivery": normalBirthDeliveryFaq.items,
  "natural-birth": naturalBirthFaq.items,
  "caesarean-birth": caesareanBirthFaq.items,
  vbac: vbacFaq.items,
};

export function generateStaticParams() {
  return services
    .filter((service) => !HIDDEN_SERVICE_SLUGS.has(service.slug))
    .map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (HIDDEN_SERVICE_SLUGS.has(slug)) {
    return { title: "Page Not Found: The Birthwave" };
  }
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service: The Birthwave" };

  const metadata = pageMetadata(
    getServiceTitle(service),
    getServiceDescription(service),
    `/services/${slug}`,
  );

  if (!isIndexableServiceSlug(slug)) {
    return {
      ...metadata,
      robots: { index: false, follow: true },
    };
  }

  return metadata;
}

// TODO(content): every service here is a structural placeholder — see
// src/content/services-content.ts.
export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (HIDDEN_SERVICE_SLUGS.has(slug)) {
    notFound();
  }
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const faqItems = isIndexableServiceSlug(slug)
    ? (SERVICE_FAQ_ITEMS[slug] ?? service.faq?.items)
    : service.faq?.items;
  const serviceVideos = getServiceVideos(slug).filter((video) => Boolean(video.uploadDate));
  const pageUrl = absoluteUrl(`/services/${slug}`);

  return (
    <PageShell>
      <JsonLd data={serviceStructuredData(service, getServiceDescription(service))} />
      <JsonLd
        data={breadcrumbStructuredData([
          { name: "Home", path: "/" },
          { name: "Our Care", path: "/services" },
          { name: service.name, path: `/services/${slug}` },
        ])}
      />
      {faqItems && faqItems.length > 0 ? (
        <JsonLd
          data={faqStructuredData(
            `${service.name} FAQ: The Birthwave`,
            `/services/${slug}`,
            faqItems,
          )}
        />
      ) : null}
      {serviceVideos.map((video) => (
        <JsonLd key={video.id} data={videoObjectStructuredData(video, pageUrl)} />
      ))}
      {slug === "pregnancy-antenatal-care" ? (
        <PregnancyAntenatalLandingPage />
      ) : slug === "birth-preparation" ? (
        <BirthPreparationLandingPage />
      ) : slug === "normal-birth-delivery" ? (
        <NormalBirthDeliveryLandingPage />
      ) : slug === "vbac" ? (
        <VbacLandingPage />
      ) : slug === "fertility-preconception" ? (
        <FertilityPreconceptionLandingPage />
      ) : slug === "vaginismus" ? (
        <VaginismusLandingPage />
      ) : slug === "gynaecology" ? (
        <GynaecologyLandingPage />
      ) : slug === "lactation" ? (
        <LactationLandingPage />
      ) : slug === "postpartum-care" ? (
        <PostpartumLandingPage />
      ) : slug === "nutrition-emotional-wellbeing" ? (
        <NutritionLandingPage />
      ) : slug === "newborn-pediatric-care" ? (
        <NewbornLandingPage />
      ) : slug === "natural-birth" ? (
        <NaturalBirthLandingPage />
      ) : slug === "caesarean-birth" ? (
        <CaesareanBirthLandingPage />
      ) : (
        <ServicePageTemplate service={service} />
      )}
    </PageShell>
  );
}
