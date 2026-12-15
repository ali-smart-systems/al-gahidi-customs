import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SITE_URL } from "@/lib/site-config";
import { PORTS_LIST } from "@/lib/ports-data";
import { SERVICES_LIST } from "@/lib/services-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const lastModified = new Date();

  const homeEntry: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  const portEntries: MetadataRoute.Sitemap = PORTS_LIST.map((port) => ({
    url: `${SITE_URL}${port.href}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const serviceEntries: MetadataRoute.Sitemap = SERVICES_LIST.map(
    (service) => ({
      url: `${SITE_URL}${service.href}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  return [...homeEntry, ...portEntries, ...serviceEntries];
}
