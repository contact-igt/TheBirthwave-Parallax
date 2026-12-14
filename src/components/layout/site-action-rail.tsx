import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CalendarDays, Phone } from "@/components/ui/lucide";
import { InstagramIcon, YouTubeIcon } from "@/components/layout/site-footer";
import { contactDirectDetails } from "@/content/contact-content";
import { footer } from "@/content/site-content";
import { WhatsAppIcon } from "@/components/ui/icons/whatsapp-icon";
import styles from "./site-action-rail.module.css";



type RailAction = {
  id: string;
  href: string;
  label: string;
  title: string;
  icon: ReactNode;
  external?: boolean;
  internal?: boolean;
  primary?: boolean;
};

export function SiteActionRail() {
  const whatsappHref = contactDirectDetails.items.find((item) => item.id === "whatsapp-chat")?.actionHref;
  const phoneHref = contactDirectDetails.items.find((item) => item.id === "call")?.actionHref;
  const instagramHref = footer.socialLinks.find((item) => item.id === "instagram")?.href;

  const actions: RailAction[] = [
    ...(whatsappHref ? [{ id: "whatsapp", href: whatsappHref, label: "Chat with The Birthwave on WhatsApp", title: "WhatsApp", icon: <WhatsAppIcon className={styles.icon} />, external: true }] : []),
    ...(phoneHref ? [{ id: "call", href: phoneHref, label: "Call The Birthwave", title: "Call us", icon: <Phone aria-hidden="true" className={styles.icon} strokeWidth={1.8} />, primary: true }] : []),
    ...(instagramHref ? [{ id: "instagram", href: instagramHref, label: "The Birthwave on Instagram", title: "Instagram", icon: <InstagramIcon className={styles.icon} />, external: true }] : []),
    { id: "appointment", href: "/contact#contact-form", label: "Book an appointment with The Birthwave", title: "Book an appointment", icon: <CalendarDays aria-hidden="true" className={styles.icon} strokeWidth={1.8} />, internal: true },
    { id: "youtube", href: "https://www.youtube.com/@thebirthwaveclinic", label: "The Birthwave on YouTube", title: "YouTube", icon: <YouTubeIcon className={styles.icon} />, external: true },
  ];
  const actionsById = new Map(actions.map((action) => [action.id, action]));

  function renderList(order: string[], className: string) {
    return (
      <ul className={`${styles.list} ${className}`}>
        {order.map((id) => {
          const action = actionsById.get(id);
          if (!action) return null;

          const className = `${styles.action}${action.primary ? ` ${styles.primary}` : ""}`;
          return (
            <li key={id}>
              {action.internal ? (
                <Link className={className} href={action.href} aria-label={action.label} title={action.title}>
                  <span className={styles.iconWrap}>{action.icon}</span>
                  <span className={styles.label}>{action.title}</span>
                  <ArrowRight aria-hidden="true" className={styles.arrow} />
                </Link>
              ) : (
                <a className={className} href={action.href} aria-label={action.label} title={action.title} target={action.external ? "_blank" : undefined} rel={action.external ? "noopener noreferrer" : undefined}>
                  <span className={styles.iconWrap}>{action.icon}</span>
                  <span className={styles.label}>{action.title}</span>
                  <ArrowRight aria-hidden="true" className={styles.arrow} />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <nav className={styles.rail} aria-label="Quick contact and social links">
      {renderList(["whatsapp", "call", "instagram", "appointment", "youtube"], styles.desktopList)}
      {renderList(["whatsapp", "instagram", "call", "appointment", "youtube"], styles.mobileList)}
    </nav>
  );
}
