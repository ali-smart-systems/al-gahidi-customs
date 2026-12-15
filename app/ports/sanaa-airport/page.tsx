import type { Metadata } from "next";
import { PORTS_DATA } from "@/lib/ports-data";
import { buildPageMetadata } from "@/lib/seo";
import { PortPageTemplate } from "@/components/PortPageTemplate";

const port = PORTS_DATA["sanaa-airport"];

export const metadata: Metadata = buildPageMetadata({
  title: port.metaTitle,
  description: port.metaDescription,
  path: port.href,
  keywords: port.keywords,
});

export default function SanaaAirportPage() {
  return <PortPageTemplate port={port} />;
}
