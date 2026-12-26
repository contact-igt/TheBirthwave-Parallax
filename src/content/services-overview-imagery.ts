export const servicesOverviewImagery = {
  hero: {
    src: "/images/web-ready/akshara-13.jpg",
    alt: "A clinician in a blue surgical gown and mask under an operating light.",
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
    src: "/images/clinic/consultation2.webp",
    alt: "A clinician speaking with two visitors across her desk at The Birthwave.",
  },
  careJourneyPlanningPregnancy: {
    src: "/images/web-ready/EXP00902.JPG",
    alt: "A presenter in pink speaking to a seated group during a workshop.",
  },
  careJourneyPregnancyCare: {
    src: "/images/web-ready/exp04556.jpg",
    alt: "Two women demonstrate a partner exercise in front of a group.",
  },
  careJourneyPreparingBirth: {
    src: "/images/web-ready/afterbirth.webp",
    alt: "A clinician speaks with a couple seated across her desk.",
  },
  careJourneyBirthOptions: {
    src: "/images/banner/image10.jpg.jpeg",
    alt: "A maternity care team prepares to support a Caesarean birth in an operating room.",
  },
  careJourneyAfterBirth: {
    src: "/images/web-ready/space.jpg",
    alt: "A warmly lit seating area with cushioned benches and an illuminated arch.",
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
