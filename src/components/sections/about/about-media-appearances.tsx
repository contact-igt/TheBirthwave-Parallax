import { AboutMediaCarousel } from "./about-media-carousel";
import styles from "./about-media-appearances.module.css";
import { AboutPressCarousel } from "./about-press-carousel";

const PRESS_FEATURES = [
  {
    publication: "Hindustan Times",
    category: "Fertility · Expert perspective",
    title: "5 fertility tips doing more harm than good",
    summary: "Dr. Santoshi addresses common fertility myths, from coconut oil to timing intercourse only around ovulation.",
    href: "https://www.hindustantimes.com/lifestyle/health/gynaecologist-shares-5-fertility-tips-doing-more-harm-than-good-cook-with-coconut-oil-have-sex-only-during-ovulation-101753677915898.html/",
    image: "/images/article/article1.jpg",
  },
  {
    publication: "Hindustan Times",
    category: "Fertility · Nutrition",
    title: "Vegetarian protein sources that support fertility",
    summary: "A practical look at plant-based protein choices for people trying to conceive.",
    href: "https://www.hindustantimes.com/lifestyle/health/5-best-sources-of-vegetarian-protein-fertility-boost-gynaecologist-explains-from-idli-and-dosa-breakfast-switch-to-oats-101753243052416.html",
    image: "/images/article/article2.webp",
  },
  {
    publication: "Hindustan Times",
    category: "Pregnancy · Labour",
    title: "Oxytocin and the body’s preparation for labour",
    summary: "Dr. Santoshi shares four gentle practices that may support the body as labour approaches.",
    href: "https://www.hindustantimes.com/lifestyle/health/gynaecologist-shares-top-4-tips-that-can-help-your-body-go-into-labour-naturally-101756031073718.html",
    image: "/images/article/article3.png",
  },
  {
    publication: "Hindustan Times",
    category: "Postpartum · Wellbeing",
    title: "Realistic weight changes after childbirth",
    summary: "A compassionate, practical perspective on weight loss after pregnancy.",
    href: "https://www.hindustantimes.com/lifestyle/health/gynaecologist-reveals-5-simple-realistic-weight-loss-tips-to-shed-extra-kilos-childbirth-want-to-lose-pregnancy-weight-101756540536070.html",
    image: "/images/article/article4.png",
  },
  {
    publication: "Audience Reports",
    category: "Fertility · Care philosophy",
    title: "A new language for fertility care",
    summary: "An interview exploring Dr. Santoshi Nandigam’s approach to making fertility care more human and personal.",
    href: "https://audiencereports.in/dr-santoshi-nandigam-and-the-new-language-of-fe/",
    secondaryHref: "https://www.linkedin.com/pulse/dr-santoshi-nandigam-new-language-fertility-care-audience-reports-liioc",
    image: "/images/article/article5.png",
  },
];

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

        <div className={styles.press}>
          <div className={styles.pressHeading}>
            <div>
              <p className="eyebrow">In the press</p>
              <h3>Thoughtful care, in the conversation.</h3>
            </div>
            <p>Articles and expert perspectives featuring Dr. Santoshi Nandigam.</p>
          </div>

          <AboutPressCarousel articles={PRESS_FEATURES} />
        </div>
      </div>
    </section>
  );
}
