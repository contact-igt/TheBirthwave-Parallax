import type { Metadata } from "next";
import { Poppins, Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { homeDescription, siteOrigin } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { siteStructuredData } from "@/lib/structured-data";
import { SiteAnalytics } from "@/components/analytics/site-analytics";
import { CHECKIN_ORIGIN_DEFAULT, isCheckinApp } from "@/lib/app-mode";
import Script from "next/script";

// Both families are confirmed brand typography (Reference/Birthwave Brand
// Guideline PDF, "Typography" pages). See docs/implementation-brief.md §1
// for the heading/body role assignment and why it needed to be inferred.
//
// Poppins has no variable axis on Google Fonts, so static weights are
// loaded explicitly; Plus Jakarta Sans is variable and loads as one file.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

// Cormorant Garamond italic weight 500 is used for editorial emphasis in H1 and section H2s.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const siteMetadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "The Birthwave | Maternity & Gynaecology Clinic, Nungambakkam",
  description: homeDescription,
  applicationName: "The Birthwave",
  creator: "The Birthwave",
  publisher: "The Birthwave",
  category: "healthcare",
  other: {
    "facebook-domain-verification": "psjunheqzzoj9dzblnrzrn0khv6r20",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// The clinic check-in deployment inherits nothing from the public website:
// no marketing description, never indexed.
const checkinMetadata: Metadata = {
  metadataBase: new URL(process.env.CHECKIN_ORIGIN ?? CHECKIN_ORIGIN_DEFAULT),
  title: "Clinic Check-in | The Birthwave",
  description: "Patient check-in for The Birthwave clinic.",
  applicationName: "The Birthwave Clinic Check-in",
  referrer: "no-referrer",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export function generateMetadata(): Metadata {
  return isCheckinApp() ? checkinMetadata : siteMetadata;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const checkin = isCheckinApp();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${plusJakartaSans.variable} ${cormorant.variable}`}
    >
      <body>
        {process.env.NODE_ENV === "development" && (
          <Script id="remove-extension-shortcut-marker" strategy="beforeInteractive">
            {`document.body?.removeAttribute("cz-shortcut-listen");`}
          </Script>
        )}
        {!checkin && (
          <>
            <Script id="capture-lead-attribution" strategy="beforeInteractive">
              {`
                (function () {
                  var storageKey = "birthwave:lead-attribution";
                  var fields = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];

                  try {
                    var url = new URL(window.location.href);
                    var attribution = {};

                    try {
                      attribution = JSON.parse(window.sessionStorage.getItem(storageKey) || "{}");
                      if (!attribution || typeof attribution !== "object" || Array.isArray(attribution)) attribution = {};
                    } catch (_) {
                      attribution = {};
                    }

                    var hasCampaign = false;
                    fields.forEach(function (field) {
                      var value = url.searchParams.get(field);
                      if (value && value.trim()) {
                        attribution[field] = value.trim().slice(0, 255);
                        if (field.indexOf("utm_") === 0) hasCampaign = true;
                      }
                    });

                    if (hasCampaign || !attribution.landing_page) {
                      attribution.landing_page = (url.pathname + url.search).slice(0, 500);
                    }
                    if (document.referrer) attribution.referrer = document.referrer.slice(0, 500);
                    window.sessionStorage.setItem(storageKey, JSON.stringify(attribution));
                  } catch (_) {
                    // Attribution capture must never block the website.
                  }
                })();
              `}
            </Script>
            <noscript>
              <iframe
                src="https://www.googletagmanager.com/ns.html?id=GTM-PW4F5S6P"
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>

            <Script id="google-tag-manager" strategy="afterInteractive">
              {`
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-PW4F5S6P');
              `}
            </Script>

            <Script id="microsoft-clarity" strategy="afterInteractive">
              {`
                (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "z16ydtrgyb");
              `}
            </Script>

            <SiteAnalytics />
            <JsonLd data={siteStructuredData} />
          </>
        )}
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[100] focus-visible:rounded-xs focus-visible:bg-ink focus-visible:px-4 focus-visible:py-2.5 focus-visible:font-body focus-visible:text-sm focus-visible:font-semibold focus-visible:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
