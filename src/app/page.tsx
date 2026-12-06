import type { Metadata } from "next";
import HomeClient from "../components/HomeClient";

export const metadata: Metadata = {
  title: "Nutrizionista Sportivo Pescara | Dr. Gian Lorenzo Malvasi",
  description: "Specialista in Nutrizione Clinica e Sportiva a Pescara. Scopri il metodo Macro Balance Synergy per ottimizzare la tua salute e performance.",
  keywords: ["nutrizionista Pescara", "posturologo Pescara", "dieta personalizzata", "performance sportiva", "Dr. Malvasi"],
  openGraph: {
    title: "Nutrizionista Sportivo Pescara | Dr. Gian Lorenzo Malvasi",
    description: "Ottimizza la tua salute con il Dr. Malvasi. Chinesiologo e Biologo Nutrizionista.",
  }
};

export default function Home() {
  return <HomeClient />;
}
