import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { DoctorProfileTemplate } from "@/features/doctors/doctor-profile-template";
import { doctors, getDoctorBySlug, hasDoctorProfilePage, type DoctorContent } from "@/content/doctors-content";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import {
  awardVideosStructuredData,
  breadcrumbStructuredData,
  personStructuredData,
} from "@/lib/structured-data";

export function generateStaticParams() {
  return doctors
    .filter((doctor) => hasDoctorProfilePage(doctor.slug))
    .map((doctor) => ({ slug: doctor.slug }));
}

const SHORT_DOCTOR_TITLES: Record<string, string> = {
  "dr-santoshi-nandigam": "Dr. Santoshi Nandigam, Obstetrician, Chennai | The Birthwave",
  "dr-deepika-sivathanu": "Dr. Deepika Sivathanu, Paediatrician, Chennai | The Birthwave",
  "dr-amudha-varshini": "Dr. Amudha Varshini, Prenatal Yoga, Chennai | The Birthwave",
  "dr-adithi-nair": "Dr. Adithi Nair, Pelvic Floor Therapy, Chennai | The Birthwave",
  "dr-sarvesh-sattanathan": "Dr. Sarvesh Sattanathan, Anaesthesiologist | The Birthwave",
  "sheethal-sathya": "Sheethal Sathya, Birth Doula & Lactation | The Birthwave",
  deepa: "Deepa, Mental Health Expert in Chennai | The Birthwave",
  rakshitha: "Rakshitha, School Psychology in Chennai | The Birthwave",
  "coach-tilak": "Coach Tilak, Strength & Conditioning, Chennai | The Birthwave",
};

function doctorPageTitle(doctor: DoctorContent): string {
  const full = `${doctor.name}, ${doctor.role} in Nungambakkam, Chennai | The Birthwave`;
  if (full.length <= 65) return full;
  if (SHORT_DOCTOR_TITLES[doctor.slug]) return SHORT_DOCTOR_TITLES[doctor.slug];
  const shortRole = doctor.role.split(/[·,]/)[0].trim();
  const withCity = `${doctor.name}, ${shortRole}, Chennai | The Birthwave`;
  return withCity.length <= 65 ? withCity : `${doctor.name}, ${shortRole} | The Birthwave`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) return { title: "Our Team: The Birthwave" };
  return pageMetadata(
    doctorPageTitle(doctor),
    `Meet ${doctor.name}, ${doctor.role}, at The Birthwave.`,
    `/doctors/${slug}`,
  );
}

// TODO(content): every profile here is a structural placeholder — see
// src/content/doctors-content.ts. No real names, credentials or bios
// exist yet; do not treat any of this as real.
export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor || !hasDoctorProfilePage(slug)) permanentRedirect("/doctors");

  return (
    <PageShell>
      <JsonLd data={personStructuredData(doctor)} />
      <JsonLd
        data={breadcrumbStructuredData([
          { name: "Home", path: "/" },
          { name: "Our Care Team", path: "/doctors" },
          { name: doctor.name, path: `/doctors/${slug}` },
        ])}
      />
      {awardVideosStructuredData(doctor.name).map((video) => (
        <JsonLd key={video.contentUrl} data={video} />
      ))}
      <DoctorProfileTemplate doctor={doctor} />
    </PageShell>
  );
}
