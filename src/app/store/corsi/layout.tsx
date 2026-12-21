import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Corsi di nutrizione online | Dott. Gianlorenzo Malvasi" },
  description: "Percorsi formativi del Dott. Gianlorenzo Malvasi su alimentazione, sport e benessere.",
  alternates: { canonical: "/store/corsi" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
