"use client";

import { useRef } from "react";
import Link from "next/link";
import Slider, { type Settings } from "react-slick";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./about-media-carousel.module.css";

type MediaFeature = {
  title: string;
  source: string;
  href: string;
  videoId?: string;
  image?: string;
};

const settings: Settings = {
  arrows: false,
  dots: true,
  dotsClass: `slick-dots ${styles.dots}`,
  customPaging: (index) => <button type="button" aria-label={`Go to carousel position ${index + 1}`} />,
  infinite: false,
  slidesToShow: 3,
  slidesToScroll: 1,
  speed: 450,
  swipeToSlide: true,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
    { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1 } },
  ],
};

export function AboutMediaCarousel({ videos }: { videos: MediaFeature[] }) {
  const slider = useRef<Slider>(null);

  return (
    <div className={styles.carousel} aria-label="Media appearances">
      <div className={styles.trackControls} aria-hidden="false">
      <div className={styles.controls} role="group" aria-label="Media carousel controls">
        <button type="button" aria-label="Previous videos" onClick={() => slider.current?.slickPrev()}>
          <ArrowLeft aria-hidden="true" size={19} />
        </button>
        <button type="button" aria-label="Next videos" onClick={() => slider.current?.slickNext()}>
          <ArrowRight aria-hidden="true" size={19} />
        </button>
      </div>
      </div>
      <Slider ref={slider} {...settings}>
        {videos.map((video) => (
          <div key={video.href} className={styles.slide}>
            <a href={video.href} target="_blank" rel="noopener noreferrer"
              aria-label={`${video.title} — opens on ${video.source.split(" · ")[0]}`}
              className={styles.card}>
              <div aria-hidden="true" className={`${styles.thumbnail} ${video.image ? styles.linkedinThumbnail : ""}`}
                style={video.image
                  ? { backgroundImage: `url(${video.image})` }
                  : video.videoId
                    ? { backgroundImage: `linear-gradient(180deg,rgba(36,26,23,.04) 35%,rgba(36,26,23,.36)),url(https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg)` }
                    : undefined}>
                <span className={styles.play}><span /></span>
              </div>
              <div className={styles.body}>
                <p className={styles.source}>
                  {video.source.startsWith("YouTube") ? (
                    <><span className={styles.youtubeMark} aria-hidden="true"><span /></span>YouTube</>
                  ) : (
                    <><span className={styles.linkedinMark} aria-hidden="true">in</span>Medway Hospitals · LinkedIn</>
                  )}
                </p>
                <h3>{video.title}</h3>
                <span className={styles.link}>Watch Video <ArrowRight aria-hidden="true" size={18} /></span>
              </div>
            </a>
          </div>
        ))}
      </Slider>
      <div className={styles.footer}>
        <Link className={styles.allVideos} href="/contact#contact-form">
          Book an Appointment <ArrowRight aria-hidden="true" size={19} />
        </Link>
      </div>
    </div>
  );
}
