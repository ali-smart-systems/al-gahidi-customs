import type { Metadata } from "next";
import { SERVICES_DATA } from "@/lib/services-data";
import { buildPageMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = SERVICES_DATA["import-export-transit"];

export const metadata: Metadata = buildPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
  keywords: service.keywords,
});

export default function ImportExportTransitPage() {
  return <ServicePageTemplate service={service} />;
}
