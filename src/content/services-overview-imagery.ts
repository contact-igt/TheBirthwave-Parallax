export const servicesOverviewImagery = {
  hero: {
    src: "/images/clinic/consultation2.webp",
    alt: "A Birthwave clinician speaking with a visitor in a private consultation room.",
  },
  careFinderYourHealth: {
    src: "/images/clinic/observation.webp",
    alt: "A woman discusses her health with a clinician in a calm consultation room.",
  },
  careFinderPregnancyBirth: {
    src: "/images/web-ready/delivery-31.jpg",
    alt: "A Birthwave obstetrician in surgical scrubs preparing to support a patient in the hospital.",
  },
  careFinderAfterBirthBaby: {
    src: "/images/services/lactation-hospital-mother-newborn.jpg",
    alt: "A mother holds her newborn while resting in a hospital room.",
  },
  careJourneyWomensHealth: {
    src: "/images/clinic/observation2.webp",
    alt: "A woman discusses her health and wellbeing with a clinician in a calm consultation room.",
  },
  careJourneyPlanningPregnancy: {
    src: "/images/clinic/writing.webp",
    alt: "A Birthwave clinician listens and takes notes during a private consultation.",
  },
  careJourneyPregnancyCare: {
    src: "/images/web-ready/delivery-31.jpg",
    alt: "An obstetrician prepares to support a patient in a hospital delivery room.",
  },
  careJourneyPreparingBirth: {
    src: "/images/clinic/birthwave-antenatal-movement-coaching.png",
    alt: "Expectant mothers practise guided movement during an antenatal class.",
  },
  careJourneyBirthOptions: {
    src: "/images/banner/image10.jpg.jpeg",
    alt: "A maternity care team prepares to support a Caesarean birth in an operating room.",
  },
  careJourneyAfterBirth: {
    src: "/images/services/lactation-hospital-mother-newborn.jpg",
    alt: "A mother holds her newborn while recovering in a hospital room.",
  },
  careJourneyBabyCare: {
    src: "/images/banner/image1.jpg.jpeg",
    alt: "A newborn's feet are gently held in a clinician's hands.",
  },
  birthApproach: {
    src: "/images/banner/image3.jpg.jpeg",
    alt: "A patient and clinician hold hands in a reassuring moment of care.",
  },
} as const;

export type ServicesOverviewImageKey = keyof typeof servicesOverviewImagery;
