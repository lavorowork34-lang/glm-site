import type { Metadata } from "next";
import ServiziClient from "../../components/ServiziClient";

export const metadata: Metadata = {
  title: "Servizi | Dr. Gian Lorenzo Malvasi - Nutrizione e Posturologia",
  description: "Scopri i servizi del Dr. Malvasi: Nutrizione Clinica, Posturologia, Chinesiologia e Coaching. Percorsi personalizzati a Pescara e Online.",
  keywords: ["nutrizione clinica", "posturologia", "chinesiologia", "coaching nutrizionale", "Pescara"],
};

export default function ServiziPage() {
  return <ServiziClient />;
}
