import type { NextConfig } from "next";

// Keep this check local to the config: Next compiles the config separately and
// its ESM loader does not resolve the extensionless TypeScript import here.
const isCheckinApp = () => process.env.CLINIC_APP?.trim().toLowerCase() === "checkin";

// Confidential routes: never cached, indexed, framed or leaked via Referer.
const privateHeaders = [
  { key: "Cache-Control", value: "no-store, max-age=0" },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
];

const nextConfig: NextConfig = {
  // Lets the marketing build and the check-in build live side by side locally.
  distDir: process.env.NEXT_DIST_DIR || ".next",

  async redirects() {
    if (isCheckinApp()) return [];

    // Preserve links to the former top-level service pages and redirect removed individual team profiles.
    return [
      { source: "/birth-preparation", destination: "/services/birth-preparation", permanent: true },
      { source: "/fertility-preconception", destination: "/services/fertility-preconception", permanent: true },
      { source: "/vaginismus", destination: "/services/vaginismus", permanent: true },
      { source: "/vbac", destination: "/services/vbac", permanent: true },
      { source: "/pregnancy-antenatal-care", destination: "/services/pregnancy-antenatal-care", permanent: true },
      { source: "/normal-birth-delivery", destination: "/services/normal-birth-delivery", permanent: true },
      { source: "/doctors/dr-deepika-sivathanu", destination: "/doctors", statusCode: 301 },
      { source: "/doctors/dr-amudha-varshini", destination: "/doctors", statusCode: 301 },
      { source: "/doctors/dr-adithi-nair", destination: "/doctors", statusCode: 301 },
      { source: "/doctors/dr-sarvesh-sattanathan", destination: "/doctors", statusCode: 301 },
      { source: "/doctors/sheethal-sathya", destination: "/doctors", statusCode: 301 },
      { source: "/doctors/deepa", destination: "/doctors", statusCode: 301 },
      { source: "/doctors/rakshitha", destination: "/doctors", statusCode: 301 },
      { source: "/doctors/coach-tilak", destination: "/doctors", statusCode: 301 },
      { source: "/doctors/sherene", destination: "/doctors", statusCode: 301 },
    ];
  },

  async headers() {
    const rules = [
      { source: "/registration", headers: privateHeaders },
      { source: "/registration/:path*", headers: privateHeaders },
      { source: "/thank-you", headers: privateHeaders },
      { source: "/staff", headers: privateHeaders },
      { source: "/staff/:path*", headers: privateHeaders },
      { source: "/api/registrations", headers: privateHeaders },
      { source: "/api/queue/:path*", headers: privateHeaders },
      { source: "/api/staff/:path*", headers: privateHeaders },
    ];

    // The whole check-in deployment is private, apart from static assets.
    if (isCheckinApp()) {
      rules.push({
        source: "/((?!_next/static|_next/image|brand/|images/|icon.png|favicon.ico).*)",
        headers: privateHeaders,
      });
    }
    return rules;
  },
};

export default nextConfig;
