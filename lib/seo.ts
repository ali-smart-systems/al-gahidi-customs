import type { Metadata } from "next";
import {
  CORE_KEYWORDS,
  LOGO_IMAGE,
  PHONE_CONTACTS,
  SITE_CONFIG,
  SITE_URL,
} from "./site-config";
import type { PageFaqItem } from "./ports-data";

export const HOME_METADATA_TITLE =
  "الجهيدي للتخليص الجمركي | جميع المنافذ والموانئ المعتمدة";

export const HOME_METADATA_DESCRIPTION =
  "مكتب الجهيدي للتخليص الجمركي والخدمات اللوجستية في جميع المنافذ والموانئ المعتمدة. متخصصون في تخليص الأدوية والمستلزمات الطبية وطب الأسنان، ومواد البناء والحديد والخشب والمصنعات.";

export function buildAbsoluteUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata(params: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const canonicalUrl = buildAbsoluteUrl(params.path);
  const logoUrl = buildAbsoluteUrl(LOGO_IMAGE.src);
  const mergedKeywords = Array.from(
    new Set([...(params.keywords ?? []), ...CORE_KEYWORDS])
  );

  const resolvedTitle: Metadata["title"] = params.title.includes(
    SITE_CONFIG.nameAr
  )
    ? { absolute: params.title }
    : params.title;

  return {
    title: resolvedTitle,
    description: params.description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "ar_YE",
      url: canonicalUrl,
      siteName: SITE_CONFIG.nameAr,
      title: params.title,
      description: params.description,
      images: [
        {
          url: logoUrl,
          width: LOGO_IMAGE.width,
          height: LOGO_IMAGE.height,
          alt: LOGO_IMAGE.alt,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
      images: [logoUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  const logoUrl = buildAbsoluteUrl(LOGO_IMAGE.src);

  return {
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_CONFIG.nameAr,
    alternateName: [SITE_CONFIG.fullNameAr, SITE_CONFIG.nameEn],
    description: SITE_CONFIG.shortDescription,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
      width: LOGO_IMAGE.width,
      height: LOGO_IMAGE.height,
    },
    image: logoUrl,
    telephone: PHONE_CONTACTS[0].international,
    sameAs: [SITE_CONFIG.facebookUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: "شارع الميناء",
      addressLocality: "الحديدة",
      addressCountry: "YE",
    },
    areaServed: [
      ...SITE_CONFIG.coveredCities.map((city) => ({
        "@type": "City",
        name: city,
      })),
      ...SITE_CONFIG.coveredHubs.map((hub) => ({
        "@type": "Place",
        name: hub,
      })),
    ],
    contactPoint: PHONE_CONTACTS.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.international,
      contactType: "customer service",
      name: phone.label,
      areaServed: "YE",
      availableLanguage: ["Arabic", "English"],
    })),
    knowsAbout: [
      "التخليص الجمركي",
      "الجمارك اليمنية",
      "تخليص الحاويات",
      "تخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان",
      "تخليص مواد البناء والحديد والخشب والمصنعات",
      "ميناء الحديدة",
      "ميناء الصليف",
      "مطار صنعاء الدولي",
      "المراكز الجمركية",
      "البيانات الجمركية",
      "الرسوم والتعرفة الجمركية",
      "الاستيراد والتصدير والترانزيت",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات وتخصصات الجهيدي للتخليص الجمركي",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "تخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "تخليص مواد البناء والحديد والخشب والمصنعات",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "تخليص الحاويات والبيانات والتصاريح والتعرفة الجمركية",
          },
        },
      ],
    },
  };
}

export function buildHomepageJsonLd(faqs: PageFaqItem[]) {
  const organization = buildOrganizationJsonLd();

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_CONFIG.nameAr,
        alternateName: SITE_CONFIG.nameEn,
        inLanguage: "ar",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildSubpageJsonLd(params: {
  path: string;
  sectionLabel: string;
  pageTitle: string;
  description: string;
  serviceType: string;
  faqs: PageFaqItem[];
}) {
  const pageUrl = buildAbsoluteUrl(params.path);
  const logoUrl = buildAbsoluteUrl(LOGO_IMAGE.src);

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: params.pageTitle,
        serviceType: params.serviceType,
        description: params.description,
        url: pageUrl,
        image: logoUrl,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: [
          "الحديدة",
          "ميناء الحديدة",
          "ميناء الصليف",
          "مطار صنعاء الدولي",
          "صنعاء",
          "ذمار",
          "إب",
          "تعز",
          "حجة",
          "عمران",
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: params.sectionLabel,
            item: `${SITE_URL}/#${
              params.path.startsWith("/ports") ? "ports" : "services"
            }`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: params.pageTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: params.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
