import type { Metadata } from "next";
import ContattiClient from "../../components/ContattiClient";

export const metadata: Metadata = {
  title: "Contatti | Dr. Gian Lorenzo Malvasi - Nutrizionista Pescara",
  description: "Contatta il Dr. Malvasi per una consulenza personalizzata a Pescara o online. Prenota il tuo appuntamento per migliorare salute e benessere.",
  keywords: ["contatti nutrizionista", "prenota consulenza", "nutrizionista Pescara", "Dr. Malvasi"],
};

export default function ContattiPage() {
  return <ContattiClient />;
}
