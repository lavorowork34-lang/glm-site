import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corsi ed eBook di nutrizione",
  description: "Corsi, eBook e strumenti del metodo Macro Balance Synergy per seguire un’alimentazione equilibrata anche da casa.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
