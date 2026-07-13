import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.solemarek.com";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/installation-chauffage`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/mentions-legales`, priority: 0.1 },
    { url: `${base}/cgv`, priority: 0.1 },
    { url: `${base}/confidentialite`, priority: 0.1 },
  ];
}
