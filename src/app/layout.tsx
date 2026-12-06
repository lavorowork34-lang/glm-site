import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "../components/ClientLayout";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import Script from "next/script";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gianlorenzomalvasi.it"),
  title: {
    default: "Dr. Gian Lorenzo Malvasi | Nutrizionista & Wellness Expert",
    template: "%s | Dr. Gian Lorenzo Malvasi",
  },
  description: "Percorso personalizzato verso il benessere attraverso nutrizione scientifica, Macro Balance Synergy e approccio olistico. Consulenze professionali a Milano.",
  keywords: ["nutrizionista", "wellness expert", "chinesiologo", "posturologo", "biologo nutrizionista", "Pescara", "Milano"],
  authors: [{ name: "Dr. Gian Lorenzo Malvasi" }],
  creator: "Dr. Gian Lorenzo Malvasi",
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://www.gianlorenzomalvasi.it/",
    siteName: "Dr. Gian Lorenzo Malvasi",
    title: "Dr. Gian Lorenzo Malvasi | Nutrizionista & Wellness Expert",
    description: "Percorso personalizzato verso il benessere attraverso nutrizione scientifica e approccio olistico.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Gian Lorenzo Malvasi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Gian Lorenzo Malvasi | Nutrizionista & Wellness Expert",
    description: "Percorso personalizzato verso il benessere attraverso nutrizione scientifica e approccio olistico.",
    images: ["/og-image.jpg"],
  },
    robots: {
      index: true,
      follow: true,
    },
    verification: {
      google: "HXGRJvGb4rlnMHKXG1L6tV3c2NcxCD_vtJnhPLCmnnQ",
    },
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
