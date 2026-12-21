import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accedi",
  description: "Area riservata ai pazienti.",
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
