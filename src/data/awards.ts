export interface Award {
  title: string;
  event: string;
  presenter: string;
  date: string;
  place: string;
  recipient: string;
  instagramUrl: string | null;
  youtubeId: string | null;
  posterSrc?: string;
  posterAlt?: string;
}

export const awards: readonly Award[] = [
  {
    title: "Change Maker of the Year",
    event: "South Indian Nakshatram Awards 2026",
    presenter: "SHE Awards (She India)",
    date: "2026-07-22",
    place: "Chennai Convention Centre, Chennai",
    recipient: "Dr. Santoshi Nandigam",
    instagramUrl: "https://www.instagram.com/reels/De6pXu5yag7/",
    youtubeId: null,
    posterSrc: "/images/awards/she-award-trophy.webp",
    posterAlt: "SHE Awards trophy received by Dr. Santoshi Nandigam, on display at The Birthwave",
  },
];
