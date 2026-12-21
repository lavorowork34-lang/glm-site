import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articoli di nutrizione e benessere",
  description: "Consigli pratici di alimentazione, sport e postura dal biologo nutrizionista Gianlorenzo Malvasi di Pescara.",
  alternates: { canonical: "/articoli" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
