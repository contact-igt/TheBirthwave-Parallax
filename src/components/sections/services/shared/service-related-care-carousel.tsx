"use client";

import { ArrowLeft, ArrowRight } from "@/components/ui/lucide";
import { useEffect, useRef, type ReactNode } from "react";
import Slider, { type Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import styles from "./service-related-care.module.css";

const settings: Settings = {
  arrows: false,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    { breakpoint: 1023, settings: { slidesToShow: 2 } },
    { breakpoint: 639, settings: { slidesToShow: 1 } },
  ],
};

export function ServiceRelatedCareCarousel({ header, cards }: { header: ReactNode; cards: ReactNode[] }) {
  const slider = useRef<Slider>(null);
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = viewport.current;
    if (!carousel) return;

    // Slick marks offscreen slides as hidden, including its loop duplicates.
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
    <>
      <div className={styles.carouselHeader}>
        {header}
        <div className={styles.carouselControls} role="group" aria-label="Related services controls">
          <button type="button" aria-label="Previous card" onClick={() => slider.current?.slickPrev()}><ArrowLeft aria-hidden="true" size={20} /></button>
          <button type="button" aria-label="Next card" onClick={() => slider.current?.slickNext()}><ArrowRight aria-hidden="true" size={20} /></button>
        </div>
      </div>
      <div ref={viewport} className={styles.carousel}>
        <Slider ref={slider} {...settings}>
          {cards.map((card, index) => <div key={index}>{card}</div>)}
        </Slider>
      </div>
    </>
  );
}
