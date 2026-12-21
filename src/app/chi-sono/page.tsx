import type { Metadata } from "next";
import ChiSonoClient from "../../components/ChiSonoClient";

export const metadata: Metadata = {
  title: "Chi sono – Biologo nutrizionista a Pescara",
  description:
    "Biologo nutrizionista, chinesiologo e posturologo clinico. Oltre 10 anni di esperienza e il metodo Macro Balance Synergy.",
  alternates: { canonical: "/chi-sono" },
};

export default function ChiSonoPage() {
  return <ChiSonoClient />;
}
