import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Gadget ed eBook | Dott. Gianlorenzo Malvasi" },
  description: "eBook e prodotti del metodo Macro Balance Synergy per uno stile di vita sano.",
  alternates: { canonical: "/store/gadget" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
