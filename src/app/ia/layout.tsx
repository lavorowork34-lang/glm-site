import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assistente IA",
  description: "Area sperimentale dell'assistente virtuale.",
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
