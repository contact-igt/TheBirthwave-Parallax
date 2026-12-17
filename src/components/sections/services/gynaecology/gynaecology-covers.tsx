import {
  Activity,
  Compass,
  Droplet,
  Flower2,
  Info,
  ShieldCheck,
  Sprout,
  Sun,
  UserCheck,
} from "@/components/ui/lucide";
import { gynaecologyCareAreas } from "@/content/pages/gynaecology";
import { GynaecologyReveal } from "./gynaecology-reveal";
import styles from "./gynaecology-page.module.css";
import { GynaecologyCareCard } from "./gynaecology-care-card";
import { GynaecologyCareCarousel } from "./gynaecology-care-carousel";

const CARE_ICONS = {
  droplet: Droplet,
  sprout: Sprout,
  activity: Activity,
  flower: Flower2,
  userHeart: UserCheck,
  sun: Sun,
  shield: ShieldCheck,
  compass: Compass,
} as const;

/**
 * Section 03 — Our Areas of Care ("What Your Care May Include").
 */
export function GynaecologyCovers() {
  return (
    <section
      id="gynaecology-care-areas"
      aria-labelledby="gynaecology-care-areas-heading"
      className={`relative isolate scroll-mt-[calc(var(--header-height)+1rem)] border-t border-[var(--color-border)] ${styles.sectionCompact} ${styles.careAreasBackdrop}`}
    >
      <GynaecologyReveal className="container-birthwave">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-10">
          <div>
            <p className="eyebrow">{gynaecologyCareAreas.eyebrow}</p>
            <h2
              id="gynaecology-care-areas-heading"
              className="mt-3 font-display text-[clamp(1.75rem,1.4rem+1.8vw,2.6rem)] leading-[1.1] font-semibold tracking-[var(--tracking-tight)] text-ink"
            >
              {gynaecologyCareAreas.heading}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-[1.65] text-ink-soft sm:text-[0.9375rem] lg:justify-self-end">
            {gynaecologyCareAreas.intro}
          </p>
        </div>

        <GynaecologyCareCarousel cards={gynaecologyCareAreas.items.map((item) => {
            const Icon = CARE_ICONS[item.icon];
            return <GynaecologyCareCard key={item.number} item={item} number={item.number} icon={<Icon className="size-4" strokeWidth={1.75} />} />;
          })} />

        <p className={`mt-6 max-w-2xl ${styles.guidanceNote}`}>
          <Info aria-hidden="true" />
          <span>{gynaecologyCareAreas.supportingNote}</span>
        </p>
      </GynaecologyReveal>
    </section>
  );
}
