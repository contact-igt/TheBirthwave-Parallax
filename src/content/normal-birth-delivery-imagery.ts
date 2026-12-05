/** Photographs and illustrations for the Normal Birth & Delivery page. */
export const normalBirthImagery = {
  faq: {
    src: "/images/clinic/consultation2.webp",
    alt: "A BirthWave clinician speaking with two visitors across her desk.",
    objectPosition: "50% 42%",
  },
  hero: {
    src: "/images/clinic/consultation.webp",
    alt: "A BirthWave clinician speaking with visitors across her desk.",
    objectPosition: "50% 48%",
  },
  consultation: {
    src: "/images/clinic/observation.webp",
    alt: "A BirthWave clinician listens to a visitor across her desk.",
    objectPosition: "50% 50%",
  },
  "labour-support": {
    src: "/images/services/normal-birth-delivery-labour-support-ai-preview-v1.webp",
    alt: "A seated expectant mother holds her partner's hand while a care professional looks on.",
    objectPosition: "52% 42%",
  },
  "after-birth": {
    src: "/images/services/normal-birth-delivery-after-birth-ai-preview-v1.webp",
    alt: "A mother holds her newborn while speaking with a care professional seated beside her.",
    objectPosition: "50% 42%",
  },
  "birth-preferences": {
    src: "/images/services/normal-birth-delivery-birth-preferences-ai-preview-v1.webp",
    alt: "An expectant couple sits together with an open notebook during a planning conversation.",
    objectPosition: "50% 40%",
  },
} as const;

export type NormalBirthImageKey = keyof typeof normalBirthImagery;
