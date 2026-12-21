import type { Metadata } from "next";
import ServiziClient from "../../components/ServiziClient";

export const metadata: Metadata = {
  title: "Servizi di nutrizione e postura a Pescara",
  description:
    "Nutrizione clinica e sportiva, dimagrimento, postura e chinesiologia a Pescara e online. Prenota al 338 848 0688.",
  alternates: { canonical: "/servizi" },
};

export default function ServiziPage() {
  return <ServiziClient />;
}
