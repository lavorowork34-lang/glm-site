import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "App GLM Wellness",
  description: "L’app per seguire il tuo piano alimentare e i progressi tra una visita e l’altra.",
  alternates: { canonical: "/app" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
