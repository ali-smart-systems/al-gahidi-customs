import type { Metadata, Viewport } from "next";
import { Cairo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import {
  CORE_KEYWORDS,
  LOGO_IMAGE,
  SITE_CONFIG,
  SITE_URL,
} from "@/lib/site-config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingContactWidget } from "@/components/FloatingContactWidget";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#132048",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.nameAr} | ${SITE_CONFIG.fullNameAr}`,
    template: `%s | ${SITE_CONFIG.nameAr}`,
  },
  description:
    "مكتب الجهيدي للتخليص الجمركي ولخدمات اللوجستية المتكاملة (Al-Gahidi Customs Clearance) — المقر الرئيسي الحديدة شارع الميناء والفروع في جميع المنافذ والموانئ الجمركية المعتمدة: ميناء الحديدة، ميناء الصليف، مطار صنعاء الدولي، والمراكز الجمركية، مع تخصص متقدم في تخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان وتخليص مواد البناء والحديد والخشب والمصنعات.",
  keywords: CORE_KEYWORDS,
  authors: [{ name: SITE_CONFIG.nameAr }],
  creator: SITE_CONFIG.nameAr,
  publisher: SITE_CONFIG.nameAr,
  icons: {
    icon: [
      {
        url: LOGO_IMAGE.src,
        type: "image/jpeg",
        sizes: "640x640",
      },
    ],
    shortcut: [
      {
        url: LOGO_IMAGE.src,
        type: "image/jpeg",
      },
    ],
    apple: [
      {
        url: LOGO_IMAGE.src,
        type: "image/jpeg",
        sizes: "640x640",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "ar_YE",
    url: SITE_URL,
    siteName: SITE_CONFIG.nameAr,
    title: `${SITE_CONFIG.nameAr} | ${SITE_CONFIG.nameEn}`,
    description: SITE_CONFIG.shortDescription,
    images: [
      {
        url: LOGO_IMAGE.src,
        width: LOGO_IMAGE.width,
        height: LOGO_IMAGE.height,
        alt: LOGO_IMAGE.alt,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.nameAr} | ${SITE_CONFIG.nameEn}`,
    description: SITE_CONFIG.shortDescription,
    images: [LOGO_IMAGE.src],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f6f8fc] text-[#101a35]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingContactWidget />
      </body>
    </html>
  );
}
