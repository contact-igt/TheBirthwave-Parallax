import { AboutMediaCarousel } from "./about-media-carousel";
import styles from "./about-media-appearances.module.css";

const VIDEO_FEATURES = [
  {
    title: "Priya Pal — Full pregnancy, IVF and postpartum interview",
    source: "YouTube · Priya Pal",
    href: "https://www.youtube.com/watch?v=DOJ8Lwmxe7s",
    videoId: "DOJ8Lwmxe7s",
  },
  {
    title: "Advice for couples trying to conceive",
    source: "YouTube · Kumudam Snegithi",
    href: "https://www.youtube.com/watch?v=y2WnbV52A-s",
    videoId: "y2WnbV52A-s",
  },
  {
    title: "Husbands in the labour room",
    source: "YouTube · Kumudam Snegithi",
    href: "https://www.youtube.com/watch?v=mXoBkDpNFSI",
    videoId: "mXoBkDpNFSI",
  },
  {
    title: "Miscarriage discussion — short excerpt",
    source: "YouTube · Priya Pal",
    href: "https://www.youtube.com/watch?v=TfyQvXIr9IE",
    videoId: "TfyQvXIr9IE",
  },
  {
    title: "Induction of labour",
    source: "Medway Hospitals · LinkedIn",
    href: "https://www.linkedin.com/posts/medwayhospitals_inductionoflabour-pregnancyfacts-drsanthoshi-activity-7361607515064684544-tpPt",
    image: "/images/web-ready/induction_of_labor.png",
  },
  {
    title: "Fluid leakage during pregnancy",
    source: "Medway Hospitals · LinkedIn",
    href: "https://www.linkedin.com/posts/medwayhospitals_medwaycares-pregnancycare-motherandbaby-activity-7384558766714777600-nimJ",
    image: "/images/web-ready/during_pregnancy.png",
  },
];

export function AboutMediaAppearances() {
  return (
    <section
      id="about-media-appearances"
      aria-labelledby="about-media-appearances-heading"
      className={`relative isolate overflow-hidden section-pad ${styles.section}`}
    >
      <div className="container-birthwave">
        <div className="mx-auto mb-5 max-w-5xl text-center sm:mb-7">
          <p className="eyebrow mx-auto text-xs font-semibold !tracking-[0.18em] text-terracotta-deep sm:text-sm">
            Conversations &amp; Interviews
          </p>
          <h2
            id="about-media-appearances-heading"
            className="mx-auto mt-2.5 max-w-4xl text-balance font-display text-h2 font-semibold leading-[1.08] tracking-[var(--tracking-tight)] text-ink"
          >
            Care conversations, shared more widely.
          </h2>
          <p className="mx-auto mt-3 max-w-4xl text-base leading-[var(--leading-relaxed)] text-ink-soft sm:text-lg">
            Interviews and short videos with Dr. Santoshi on fertility, pregnancy, birth and recovery.
          </p>
        </div>

        <AboutMediaCarousel videos={VIDEO_FEATURES} />
      </div>
    </section>
  );
}
