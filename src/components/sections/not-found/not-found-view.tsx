import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Headset, House, MessageCircle, Phone, Stethoscope, Users } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import styles from "./not-found.module.css";

const destinations = [
  { href: "/", icon: House, title: <>Return to<br />Birthwave Home</>, description: "Explore our maternity services, care philosophy, and hospital overview.", action: "Go to Home" },
  { href: "/services", icon: Stethoscope, title: <>Explore<br />Our Care</>, description: "Discover our specialties, from antenatal care to fertility, gynecology, and more.", action: "View All Specialties" },
  { href: "/doctors", icon: Users, title: <>Meet Our<br />Doctors</>, description: "Find experienced specialists and book an appointment with our care team.", action: "View Our Experts" },
];

function ErrorMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 550 108" role="img" aria-label="404">
      <defs>
        <path id="four" fillRule="evenodd" d="M4 65 47 3H68V66H81V83H68V104H49V83H4ZM24 66H49V27Z" />
        <linearGradient id="pulse"><stop stopColor="var(--color-terracotta)"/><stop offset=".6" stopColor="var(--color-terracotta-deep)"/><stop offset="1" stopColor="var(--color-surface)"/></linearGradient>
      </defs>
      <g fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <use href="#four"/><use href="#four" x="185"/>
        <path d="M122 105C82 94 82 1 136 1C191 1 192 93 149 106L149 93Q165 88 156 71L150 66Q154 58 145 53L136 44L138 40Q146 44 147 36L151 34L150 29Q157 20 144 15Q128 6 124 22Q116 25 125 33L128 32Q127 39 122 43Q114 49 116 78Q117 83 125 85Q116 96 122 105ZM124 76L130 79L127 61Z" fillRule="evenodd"/>
      </g>
      <path d="M275 62H310C318 62 315 47 328 67Q331 72 341 29L347 91L353 62C363 64 361 63 366 52Q369 62 373 62H424C381 32 420 25 427 41C434 25 467 33 429 62H550" fill="none" stroke="url(#pulse)" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  );
}

export function NotFoundView() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={styles.page}>
        <div className={styles.wrap}>
          <div className={styles.hero}>
            <Image className={styles.art} src="/404-mother.webp" width={1254} height={1254} sizes="(max-width: 760px) 90vw, 610px" alt="A mother cradling her sleeping baby" preload />
            <div className={styles.copy}>
              <span className={styles.badge}>&bull; A gentle detour&ensp;&bull;&ensp;The Birthwave care portal</span>
              <ErrorMark />
              <h1>We couldn&rsquo;t find the page<br /> you were looking for, but your <em>care is never lost.</em></h1>
              <p>The page may have been moved, renamed, or is temporarily unavailable. Let&rsquo;s guide you back to the care and information you need.</p>
              <div className={styles.actions}>
                <Link href="/">Go to Home Page <ArrowRight size={18}/></Link>
                <Link href="/contact">
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>
          </div>
          <nav aria-labelledby="guide">
            <h2 id="guide">Or, where would you like to be gently guided?</h2>
            <div className={styles.cards}>
              {destinations.map(({href, icon: Icon, title, description, action}) => (
                <Link key={href} href={href}>
                  <span className={styles.icon}><Icon size={34}/></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <strong>{action} <ArrowRight size={18} /></strong>
                </Link>
              ))}
            </div>
          </nav>
          <aside className={styles.help}>
            <span className={styles.icon}><Headset size={36}/></span>
            <div><h3>How Can We Help You?</h3><p>Our team is here to help you find the right care, book an appointment, or answer your questions.</p></div>
            <div className={styles.phone}>
              <a href="tel:+917904251378"><Phone size={21}/>+91 79042 51378</a>
              Call us at The Birthwave
            </div>
            <svg aria-hidden="true" viewBox="0 0 100 100">
              <path fill="none" stroke="currentColor" d="M0 100Q50 78 75 26"/>
              <path fill="currentColor" d="M67 41Q70 8 96 0Q95 24 67 41M50 65Q75 41 99 51Q85 70 50 65M56 55Q42 18 55 10Q68 24 56 55M33 80Q22 48 37 24Q51 42 33 80M19 89Q53 71 73 87Q55 99 19 89M12 94Q0 60 12 50Q27 62 12 94"/>
            </svg>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
