"use client";

import { ArrowLeft, ArrowRight } from "@/components/ui/lucide";
import { useEffect, useRef } from "react";
import Slider, { type Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import styles from "./gynaecology-page.module.css";

const settings: Settings = {
  arrows: false,
  slidesToShow: 4,
  slidesToScroll: 1,
  infinite: false,
  autoplay: true,
  autoplaySpeed: 5000,
  speed: 500,
  pauseOnHover: true,
  pauseOnFocus: true,
  waitForAnimate: false,
  responsive: [
    { breakpoint: 1280, settings: { slidesToShow: 3 } },
    { breakpoint: 900, settings: { slidesToShow: 2 } },
    { breakpoint: 600, settings: { slidesToShow: 1 } },
  ],
};

export function GynaecologyCareCarousel({ cards }: { cards: React.ReactNode[] }) {
  const slider = useRef<Slider>(null);
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = viewport.current;
    if (!carousel) return;

    const syncFocus = () => {
      carousel.querySelectorAll<HTMLElement>(".slick-slide").forEach((slide) => {
        slide.inert = slide.getAttribute("aria-hidden") === "true";
      });
    };
    syncFocus();
    const observer = new MutationObserver(syncFocus);
    observer.observe(carousel, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-hidden"] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-8">
      <div className={styles.careCarouselHeader}>
        <span className="text-sm text-ink-soft" aria-live="polite">Explore our areas of care</span>
        <div className={styles.careCarouselControls} role="group" aria-label="Areas of care controls">
          <button type="button" aria-label="Previous area of care" onClick={() => slider.current?.slickPrev()}><ArrowLeft aria-hidden="true" size={20} /></button>
          <button type="button" aria-label="Next area of care" onClick={() => slider.current?.slickNext()}><ArrowRight aria-hidden="true" size={20} /></button>
        </div>
      </div>
      <div ref={viewport} className={styles.careCarousel}>
        <Slider ref={slider} {...settings}>
          {cards.map((card, index) => <div key={index}>{card}</div>)}
        </Slider>
      </div>
    </div>
  );
}
