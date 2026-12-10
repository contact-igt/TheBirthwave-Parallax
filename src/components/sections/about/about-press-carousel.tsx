"use client";

import { useRef } from "react";
import Image from "next/image";
import Slider, { type Settings } from "react-slick";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./about-media-appearances.module.css";

type Article = { publication: string; category: string; title: string; summary: string; href: string; image: string; secondaryHref?: string };

const settings: Settings = {
  arrows: false, dots: true, infinite: false, speed: 450, slidesToShow: 3, slidesToScroll: 1,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2 } },
    { breakpoint: 640, settings: { slidesToShow: 1 } },
  ],
};

export function AboutPressCarousel({ articles }: { articles: Article[] }) {
  const slider = useRef<Slider>(null);
  return <div className={styles.pressCarousel} aria-label="Articles featuring Dr. Santoshi">
    <div className={styles.pressControls} role="group" aria-label="Article carousel controls">
      <button type="button" aria-label="Previous articles" onClick={() => slider.current?.slickPrev()}><ArrowLeft size={19} /></button>
      <button type="button" aria-label="Next articles" onClick={() => slider.current?.slickNext()}><ArrowRight size={19} /></button>
    </div>
    <Slider ref={slider} {...settings}>
      {articles.map((article, index) => <div className={styles.pressSlide} key={article.href}>
        <article className={styles.pressCard}>
          <div className={styles.pressImage}><Image src={article.image} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 90vw" /></div>
          <div className={styles.pressBody}>
            <div className={styles.pressMeta}><span className={styles.publication}>{article.publication}</span><span className={styles.category}>{article.category}</span></div>
            <span className={styles.pressNumber} aria-hidden="true">0{index + 1}</span>
            <h4>{article.title}</h4><p>{article.summary}</p>
            <div className={styles.pressLinks}>
              <a className={styles.pressPrimaryLink} href={article.href} target="_blank" rel="noopener noreferrer" aria-label={`Read ${article.title} on ${article.publication}`}>Read article <ArrowUpRight size={17} aria-hidden="true" /></a>
              {article.secondaryHref && <a href={article.secondaryHref} target="_blank" rel="noopener noreferrer">LinkedIn edition <ArrowUpRight size={17} aria-hidden="true" /></a>}
            </div>
          </div>
        </article>
      </div>)}
    </Slider>
  </div>;
}
