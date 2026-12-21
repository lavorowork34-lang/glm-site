import type { Metadata } from "next";
import ContattiClient from "../../components/ContattiClient";

export const metadata: Metadata = {
  title: "Contatti – Nutrizionista a Pescara, Via Piomba 20",
  description:
    "Ricevo presso BodyMind Clinic, Via Piomba 20, Pescara. Lun–Ven 9–19, sabato su appuntamento. Tel. e WhatsApp 338 848 0688.",
  alternates: { canonical: "/contatti" },
};

export default function ContattiPage() {
  return <ContattiClient />;
}
