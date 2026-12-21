import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Registrati",
  description: "Area riservata ai pazienti.",
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
