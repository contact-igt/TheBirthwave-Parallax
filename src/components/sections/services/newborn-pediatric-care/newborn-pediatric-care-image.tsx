import { newbornImagery, type NewbornImageKey } from "@/content/pages/newborn-pediatric-care";
import Image from "next/image";

/**
 * The four conceptual image spots this page still needs (Trust-Building
 * Introduction, What the Consultation May Cover, Questions Parents Often
 * Bring, First Consultation) — the hero's own real photograph is handled
 * separately in `newborn-pediatric-care-hero.tsx`. No image-generation tool
 * is available in this session (see
 * `newborn-pediatric-care-landing-imagery.ts`'s own top comment), so every
 * instance here renders the site's established gradient `MediaPlaceholder`
 * or renders the selected local photograph through Next Image.
 */
export function NewbornImage({
  imageKey,
  corner = "tr",
  aspect = "aspect-[4/5]",
  className,
}: {
  imageKey: Exclude<NewbornImageKey, "hero">;
  corner?: "tr" | "tl" | "br" | "bl";
  aspect?: string;
  className?: string;
}) {
  const image = newbornImagery[imageKey];
  return (
    <div className={`relative overflow-hidden rounded-tr-panel rounded-tl-xs rounded-br-xs rounded-bl-xs ${aspect} ${className ?? ""}`}>
      {"src" in image ? (
        <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1023px) 90vw, 45vw" className="object-cover" />
      ) : (
        <div role="img" aria-label={image.alt} className="absolute inset-0" style={{ backgroundImage: image.gradient }} />
      )}
    </div>
  );
}
