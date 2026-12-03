import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dienstleistungen-mainwerk.de";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: base + "/impressum", changeFrequency: "yearly", priority: 0.3 },
    { url: base + "/datenschutz", changeFrequency: "yearly", priority: 0.3 }
  ];
}