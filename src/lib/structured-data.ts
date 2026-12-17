import type { DoctorContent } from "@/content/doctors-content";
import type { ServiceContent } from "@/content/services-content";
import type { ServiceVideo } from "@/content/service-videos";
import { awards, type Award } from "@/data/awards";
import { absoluteUrl, homeDescription, siteOrigin } from "@/lib/seo";

const schemaContext = "https://schema.org";

export const clinicId = `${siteOrigin}/#clinic`;
export const websiteId = `${siteOrigin}/#website`;

export const siteStructuredData = {
  "@context": schemaContext,
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": clinicId,
      name: "The Birthwave",
      url: siteOrigin,
      logo: absoluteUrl("/brand/wordmark-mauve.png"),
      image: absoluteUrl("/images/clinic/birthwave-web.jpg"),
      description: homeDescription,
      medicalSpecialty: ["Obstetric", "Gynecologic", "Pediatric"],
      hasMap: "https://maps.app.goo.gl/7bLsmm87HDyki1DJA",
      areaServed: { "@type": "City", name: "Chennai" },
      telephone: "+91 79042 51378",
      email: "thebirthwave@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "No. 8/15, Mahalingapuram Main Road, Nungambakkam",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600034",
        addressCountry: "IN",
      },
      // TODO(clinic): add openingHoursSpecification once the clinic confirms its hours.
      geo: {
        "@type": "GeoCoordinates",
        latitude: 13.0553612,
        longitude: 80.2345252,
      },
      sameAs: [
        "https://www.instagram.com/thebirthwave",
        "https://www.youtube.com/@thebirthwaveclinic",
        "https://maps.google.com/?cid=3292042099785029889",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteOrigin,
      name: "The Birthwave",
      description: homeDescription,
      inLanguage: "en-IN",
      publisher: { "@id": clinicId },
    },
  ],
} as const;

interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbStructuredData(items: BreadcrumbItem[]) {
  return {
    "@context": schemaContext,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageStructuredData({
  type = "WebPage",
  name,
  description,
  path,
}: {
  type?: "AboutPage" | "CollectionPage" | "ContactPage" | "FAQPage" | "WebPage";
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": schemaContext,
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    about: { "@id": clinicId },
  };
}

export function serviceStructuredData(
  service: ServiceContent,
  description = service.shortDescription,
) {
  const path = `/services/${service.slug}`;
  return {
    "@context": schemaContext,
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    url: absoluteUrl(path),
    name: service.name,
    description,
    provider: { "@id": clinicId },
    areaServed: { "@type": "City", name: "Chennai" },
  };
}

function medicalSpecialtyFor(doctor: DoctorContent): string | string[] | undefined {
  if (!doctor.name.startsWith("Dr.")) return undefined;
  const role = doctor.role.toLowerCase();
  if (role.includes("obstetric") || role.includes("gynaecolog")) {
    return ["Obstetric", "Gynecologic"];
  }
  if (role.includes("paediatric")) return "Pediatric";
  if (role.includes("anaesthesiol")) return "Anesthesia";
  if (role.includes("pelvic floor")) return "Physiotherapy";
  return undefined;
}

export function personStructuredData(doctor: DoctorContent) {
  const path = `/doctors/${doctor.slug}`;
  const isPhysician = doctor.name.startsWith("Dr.");
  const medicalSpecialty = medicalSpecialtyFor(doctor);
  const doctorAwards = awards
    .filter((award) => award.recipient === doctor.name)
    .map((award) => `${award.title}, ${award.event}`);
  return {
    "@context": schemaContext,
    "@type": isPhysician ? "Physician" : "Person",
    "@id": `${absoluteUrl(path)}#person`,
    url: absoluteUrl(path),
    name: doctor.name,
    jobTitle: doctor.role,
    ...(medicalSpecialty ? { medicalSpecialty } : {}),
    ...(doctorAwards.length > 0 ? { award: doctorAwards } : {}),
    ...(doctor.photo.src ? { image: absoluteUrl(doctor.photo.src) } : {}),
    worksFor: { "@id": clinicId },
  };
}

export function awardVideoStructuredData(award: Award) {
  if (!award.youtubeId) return null;
  const id = encodeURIComponent(award.youtubeId);
  return {
    "@context": schemaContext,
    "@type": "VideoObject",
    name: `${award.title} — ${award.event}`,
    description: `${award.recipient} receiving ${award.title} at ${award.event} presented by ${award.presenter} in ${award.place}.`,
    thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    uploadDate: award.date,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
  };
}

export function awardVideosStructuredData(recipient?: string) {
  return awards
    .filter((award) => award.youtubeId && (!recipient || award.recipient === recipient))
    .map(awardVideoStructuredData)
    .filter((item): item is NonNullable<typeof item> => item !== null);
}

export function videoObjectStructuredData(video: ServiceVideo, pageUrl: string) {
  const id = encodeURIComponent(video.id);
  return {
    "@context": schemaContext,
    "@type": "VideoObject",
    "@id": `${pageUrl}#video-${id}`,
    mainEntityOfPage: pageUrl,
    name: video.title,
    description: video.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    ...(video.uploadDate ? { uploadDate: video.uploadDate } : {}),
    ...(video.duration ? { duration: video.duration } : {}),
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    publisher: { "@id": clinicId },
  };
}

export function itemListStructuredData(
  name: string,
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": schemaContext,
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function faqStructuredData(
  name: string,
  path: string,
  items: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": schemaContext,
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    url: absoluteUrl(path),
    name,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
