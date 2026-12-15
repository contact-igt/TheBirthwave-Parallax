import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/lucide";
import type { ComponentType, CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ServiceRelatedCareCarousel } from "./service-related-care-carousel";
import styles from "./service-related-care.module.css";

interface RelatedCareProps {
  id: string;
  eyebrow: string;
  heading: string;
  description?: string;
  services: readonly { title: string; description: string; href: string }[];
  cta?: { label: string; href: string };
  carousel?: boolean;
  Reveal?: ComponentType<{ children: ReactNode }>;
  cardMotionAttribute?: string;
  headerMotionAttribute?: string;
}

/** Shared related-care section used by the service landing pages. */
export function ServiceRelatedCare({ id, eyebrow, heading, description, services, cta, carousel, Reveal, cardMotionAttribute, headerMotionAttribute }: RelatedCareProps) {
  const headerMotion = (index: number) => headerMotionAttribute ? {
    [headerMotionAttribute]: "",
    style: { "--birth-prep-index": index } as CSSProperties,
  } : {};
  const header = (
    <header className={styles.header}>
      <p {...headerMotion(0)} className={styles.eyebrow}><span aria-hidden="true" />{eyebrow}</p>
      <h2 {...headerMotion(1)} id={`${id}-heading`}>{heading}</h2>
      {description ? <p {...headerMotion(2)} className={styles.description}>{description}</p> : null}
    </header>
  );
  const cards = services.map((service, index) => (
    <Link
      key={service.href}
      href={service.href}
      className={styles.card}
      {...(cardMotionAttribute ? {
        [cardMotionAttribute]: "",
        style: { "--birth-prep-index": index + (headerMotionAttribute ? 3 : 0) } as CSSProperties,
      } : {})}
    >
      <div className={styles.titleRow}>
        <h3>{service.title}</h3>
        <span className={styles.arrow} aria-hidden="true"><ArrowUpRight size={16} /></span>
      </div>
      <p>{service.description}</p>
    </Link>
  ));
  const content = (
    <>
      {carousel ? <ServiceRelatedCareCarousel header={header} cards={cards} /> : (
        <>
          {header}
          <ul className={styles.grid}>{cards.map((card, index) => <li key={services[index]?.href ?? index}>{card}</li>)}</ul>
        </>
      )}
      {cta ? (
        <div
          {...(headerMotionAttribute ? {
            [headerMotionAttribute]: "",
            style: { "--birth-prep-index": services.length + 3 } as CSSProperties,
          } : {})}
          className={carousel ? styles.carouselCta : styles.cta}
        >
          <Button href={cta.href} variant={carousel ? "primary" : "ghost"}>{cta.label}</Button>
        </div>
      ) : null}
    </>
  );
  return (
    <section id={id} aria-labelledby={`${id}-heading`} data-service-related-care className={styles.section}>
      <div className="container-birthwave">
        {Reveal ? <Reveal>{content}</Reveal> : content}
      </div>
    </section>
  );
}
