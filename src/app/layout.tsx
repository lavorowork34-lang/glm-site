import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "../components/ClientLayout";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import Script from "next/script";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/next";

const SITE_URL = "https://www.ildocdellasalute.eu";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Biologo Nutrizionista a Pescara | Dott. Gianlorenzo Malvasi",
    template: "%s | Dott. Gianlorenzo Malvasi",
  },
  description:
    "Biologo nutrizionista, chinesiologo e posturologo clinico a Pescara, presso BodyMind Clinic in Via Piomba 20. Piani alimentari personalizzati, visite in studio e online.",
  keywords: [
    "nutrizionista Pescara",
    "biologo nutrizionista Pescara",
    "nutrizionista sportivo Pescara",
    "dieta personalizzata Pescara",
    "posturologo Pescara",
    "chinesiologo Pescara",
    "Gianlorenzo Malvasi",
  ],
  authors: [{ name: "Dott. Gianlorenzo Malvasi", url: SITE_URL }],
  creator: "Dott. Gianlorenzo Malvasi",
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: SITE_URL,
    siteName: "Dott. Gianlorenzo Malvasi – Biologo Nutrizionista",
    title: "Biologo Nutrizionista a Pescara | Dott. Gianlorenzo Malvasi",
    description:
      "Nutrizione clinica e sportiva, postura e movimento a Pescara e online. Metodo Macro Balance Synergy.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Biologo Nutrizionista a Pescara | Dott. Gianlorenzo Malvasi",
    description:
      "Nutrizione clinica e sportiva, postura e movimento a Pescara e online.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "HXGRJvGb4rlnMHKXG1L6tV3c2NcxCD_vtJnhPLCmnnQ",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HealthAndBeautyBusiness", "ProfessionalService"],
      "@id": `${SITE_URL}/#studio`,
      name: "Dott. Gianlorenzo Malvasi – Biologo Nutrizionista",
      url: SITE_URL,
      telephone: "+393388480688",
      email: "info@gianlorenzomalvasi.it",
      priceRange: "€€",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Via Piomba 20",
        postalCode: "65128",
        addressLocality: "Pescara",
        addressRegion: "PE",
        addressCountry: "IT",
      },
      geo: { "@type": "GeoCoordinates", latitude: 42.4560534, longitude: 14.2075749 },
      hasMap: "https://maps.app.goo.gl/xCB4rf3SYZMMxcab7",
      areaServed: ["Pescara", "Montesilvano", "Francavilla al Mare", "Chieti", "Spoltore"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "19:00",
        },
      ],
      founder: { "@id": `${SITE_URL}/#persona` },
      sameAs: ["https://www.instagram.com/dott.gianlorenzomalvasi/"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#persona`,
      name: "Gianlorenzo Malvasi",
      honorificPrefix: "Dott.",
      jobTitle: "Biologo Nutrizionista, Chinesiologo e Posturologo Clinico",
      url: SITE_URL,
      worksFor: {
        "@type": "MedicalClinic",
        name: "BodyMind Clinic",
        url: "https://bodymindclinic.it/",
      },
      sameAs: [
        "https://www.instagram.com/dott.gianlorenzomalvasi/",
        "https://bodymindclinic.it/",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Poppins', sans-serif" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="d719dc7e-fbdf-4d00-b7b3-6128187f31c7"
        />
          <ClientLayout>{children}</ClientLayout>
          <Toaster position="top-center" richColors />
          <VisualEditsMessenger />
      <Analytics />

      </body>
    </html>
  );
}
