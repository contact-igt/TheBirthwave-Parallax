/**
 * Navigation content — The Birth Wave
 *
 * Header links, the persistent booking CTA, and (via re-export) whatever
 * the footer's own wayfinding links point at — kept in one place so a
 * label or destination is never edited in two spots.
 */

export const navigation = {
  links: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Care", href: "/services" },
    { label: "Doctors", href: "/doctors" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact#contact-form" },
  ],
  cta: {
    label: "Book a Consult",
    href: "/contact#contact-form",
  },
} as const;
