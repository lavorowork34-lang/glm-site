import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prenota una visita nutrizionale a Pescara o online",
  description: "Prenota una consulenza nutrizionale in studio a Pescara (Via Piomba 20) o in videochiamata con il Dott. Gianlorenzo Malvasi.",
  alternates: { canonical: "/prenota" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
