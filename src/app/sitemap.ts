import type { MetadataRoute } from "next";

const SITE_URL = "https://www.ildocdellasalute.eu";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/servizi", priority: 0.9 },
    { path: "/chi-sono", priority: 0.8 },
    { path: "/contatti", priority: 0.9 },
    { path: "/prenota", priority: 0.8 },
    { path: "/articoli", priority: 0.7 },
    { path: "/store", priority: 0.5 },
    { path: "/store/corsi", priority: 0.4 },
    { path: "/store/gadget", priority: 0.4 },
    { path: "/app", priority: 0.4 },
  ];
  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
