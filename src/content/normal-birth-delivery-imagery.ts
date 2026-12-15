/** Photographs and illustrations for the Normal Birth & Delivery page. */
export const normalBirthImagery = {
  faq: {
    src: "/images/clinic/birthwave-web.jpg",
    alt: "The BirthWave clinic entrance and reception area.",
    objectPosition: "50% 50%",
  },
  hero: {
    src: "/images/services/20260501_185044-200kb.jpg",
    alt: "A mother holds her newborn with a family member beside them.",
    objectPosition: "50% 48%",
  },
  consultation: {
    src: "/images/services/EXP01034-200kb.jpg",
    alt: "A clinician discusses care with a patient during a consultation.",
    objectPosition: "50% 42%",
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
