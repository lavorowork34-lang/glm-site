import type { Metadata } from "next";
import ChiSonoClient from "../../components/ChiSonoClient";

export const metadata: Metadata = {
  title: "Chi Sono | Dr. Gian Lorenzo Malvasi - Posturologo & Nutrizionista",
  description: "Conosci il Dr. Gian Lorenzo Malvasi: Chinesiologo Posturologo Clinico e Biologo Nutrizionista specializzato in percorsi di salute integrata.",
  keywords: ["Gian Lorenzo Malvasi", "chi sono", "posturologo Pescara", "nutrizionista Pescara"],
};

export default function ChiSonoPage() {
  return <ChiSonoClient />;
}
