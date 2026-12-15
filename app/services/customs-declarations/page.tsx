import type { Metadata } from "next";
import { SERVICES_DATA } from "@/lib/services-data";
import { buildPageMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = SERVICES_DATA["customs-declarations"];

export const metadata: Metadata = buildPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
  keywords: service.keywords,
});

export default function CustomsDeclarationsPage() {
  return <ServicePageTemplate service={service} />;
}
