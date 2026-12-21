import type { Metadata } from "next";
import HomeClient from "../components/HomeClient";

export const metadata: Metadata = {
  title: { absolute: "Biologo Nutrizionista a Pescara | Dott. Gianlorenzo Malvasi" },
  description:
    "Nutrizionista clinico e sportivo a Pescara, presso BodyMind Clinic in Via Piomba 20. Piani personalizzati, visite in studio e online.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomeClient />;
}
