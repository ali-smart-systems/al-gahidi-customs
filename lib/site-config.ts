export interface PhoneContact {
  local: string;
  international: string;
  whatsappDigits: string;
  telHref: string;
  label: string;
  role: string;
  isPrimary?: boolean;
}

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const SITE_URL = rawSiteUrl
  ? (/^https?:\/\//i.test(rawSiteUrl)
      ? rawSiteUrl
      : `https://${rawSiteUrl}`
    ).replace(/\/+$/, "")
  : "https://al-gahidi-customs.vercel.app";

export const LOGO_IMAGE = {
  src: "/images/al-gahidi-logo.jpg",
  width: 640,
  height: 640,
  alt: "شعار مكتب الجهيدي للتخليص الجمركي ولخدمات اللوجستية المتكاملة - Al-Gahidi Customs Clearance",
} as const;

export const SITE_CONFIG = {
  nameAr: "الجهيدي للتخليص الجمركي",
  fullNameAr: "مكتب الجهيدي للتخليص الجمركي ولخدمات اللوجستية المتكاملة",
  nameEn: "Al-Gahidi Customs Clearance",
  shortDescription:
    "مكتب الجهيدي للتخليص الجمركي والخدمات اللوجستية في جميع المنافذ البرية والموانئ البحرية المعتمدة في اليمن: نخلّص جميع البضائع المستوردة بمختلف الأنشطة التجارية (الحاويات، البضائع العامة، المواد الغذائية والاستهلاكية، الأجهزة والمعدات، الإلكترونيات، السيارات وقطع الغيار، المنسوجات، الكيماويات، الأدوية والمستلزمات الطبية وطب الأسنان، ومواد البناء والحديد والخشب والمصنعات).",
  headquarters: "الحديدة - شارع الميناء",
  branches: "جميع المنافذ البرية والموانئ البحرية والمراكز الجمركية المعتمدة",
  branchesLabel: "الفروع في جميع المنافذ البرية والموانئ البحرية والمراكز الجمركية المعتمدة",
  facebookUrl: "https://www.facebook.com/share/1APYg7ZbUj/",
  workingHours: "متابعة مستمرة على مدار الأسبوع لعمليات التخليص الجمركي والمنافذ",
  countryCode: "+967",
  defaultWhatsAppNumber: "967777131442",
  siteUrl: SITE_URL,
  logo: LOGO_IMAGE,
  coveredCities: [
    "الحديدة",
    "صنعاء",
    "ذمار",
    "إب",
    "تعز",
    "حجة",
    "عمران",
  ] as const,
  coveredHubs: [
    "ميناء الحديدة",
    "ميناء الصليف",
    "مطار صنعاء الدولي",
    "المراكز والمنافذ الجمركية والبرية المعتمدة",
    "جميع المنافذ البرية والموانئ البحرية المعتمدة في اليمن",
  ] as const,
} as const;

export const PHONE_CONTACTS: readonly PhoneContact[] = [
  {
    local: "777131442",
    international: "+967 777 131 442",
    whatsappDigits: "967777131442",
    telHref: "tel:+967777131442",
    label: "الخط الرئيسي - عمليات ميناء الحديدة",
    role: "التخليص الجمركي والحاويات",
    isPrimary: true,
  },
  {
    local: "781131442",
    international: "+967 781 131 442",
    whatsappDigits: "967781131442",
    telHref: "tel:+967781131442",
    label: "خط البيانات والتعرفة الجمركية",
    role: "الرسوم والتعرفة والتصاريح",
  },
  {
    local: "781534442",
    international: "+967 781 534 442",
    whatsappDigits: "967781534442",
    telHref: "tel:+967781534442",
    label: "خط ميناء الصليف والبضائع السائبة",
    role: "تخليص الصب والسفن والمناولة",
  },
  {
    local: "778365758",
    international: "+967 778 365 758",
    whatsappDigits: "967778365758",
    telHref: "tel:+967778365758",
    label: "خط مطار صنعاء الدولي والمراكز الجمركية",
    role: "الشحن الجوي والمعاملات العاجلة",
  },
  {
    local: "777741369",
    international: "+967 777 741 369",
    whatsappDigits: "967777741369",
    telHref: "tel:+967777741369",
    label: "خط الاستيراد والتصدير والترانزيت",
    role: "النقل اللوجستي والتسليم للمحافظات",
  },
  {
    local: "775438104",
    international: "+967 775 438 104",
    whatsappDigits: "967775438104",
    telHref: "tel:+967775438104",
    label: "خط تخليص الأدوية ومستلزمات الأسنان ومواد البناء",
    role: "الأدوية والطبية والحديد والخشب والمصنعات",
  },
] as const;

export const CORE_KEYWORDS: string[] = [
  "الجهيدي للتخليص الجمركي",
  "مكتب الجهيدي للتخليص الجمركي ولخدمات اللوجستية المتكاملة",
  "Al-Gahidi Customs Clearance",
  "تخليص جمركي",
  "التخليص الجمركي",
  "مخلص جمركي",
  "المخلص الجمركي",
  "مخلصين جمركيين",
  "مخلص",
  "تخليص",
  "جمرك",
  "جمارك",
  "جمركي",
  "جمركية",
  "الجمارك اليمنية",
  "معقب جمركي",
  "وكيل جمركي",
  "وسيط جمركي",
  "خدمات جمركية",
  "معاملات جمركية",
  "تخليص الجمارك",
  "أفضل مخلص جمركي",
  "أرقام مخلصين جمركيين",
  "شركة تخليص جمركي",
  "ميناء الحديدة",
  "ميناء الصليف",
  "مطار صنعاء الدولي",
  "المراكز الجمركية",
  "الحديدة",
  "صنعاء",
  "ذمار",
  "إب",
  "تعز",
  "حجة",
  "عمران",
  "تخليص جميع البضائع",
  "تخليص البضائع العامة والحاويات",
  "تخليص المواد الغذائية والاستهلاكية",
  "تخليص الأجهزة والمعدات والإلكترونيات",
  "تخليص السيارات وقطع الغيار",
  "تخليص المنسوجات والملابس",
  "تخليص الكيماويات والمواد الصناعية",
  "تخليص الأدوية",
  "تخليص المستلزمات الطبية",
  "تخليص مستلزمات طب الأسنان",
  "مخلص جمركي للأدوية والمستلزمات الطبية",
  "تخليص مواد البناء",
  "تخليص الحديد والخشب والمصنعات",
  "مخلص جمركي لمواد البناء والحديد",
  "تخليص الأخشاب والمصنعات",
  "المنافذ البرية والموانئ البحرية المعتمدة",
];

export function buildWhatsAppUrl(
  message: string,
  whatsappDigits: string = SITE_CONFIG.defaultWhatsAppNumber
): string {
  const cleanDigits = whatsappDigits.replace(/\D/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildPageWhatsAppUrl(
  pageTitle: string,
  whatsappDigits: string = SITE_CONFIG.defaultWhatsAppNumber
): string {
  const message = `السلام عليكم ورحمة الله، أتواصل مع مكتب الجهيدي للتخليص الجمركي بخصوص صفحة: ${pageTitle}. أرجو تزويدي بتفاصيل الخدمة وإجراءات التخليص الجمركي.`;
  return buildWhatsAppUrl(message, whatsappDigits);
}

export const NAV_PORTS = [
  { href: "/ports/hodeidah", title: "ميناء الحديدة", code: "HDH-01" },
  { href: "/ports/salif", title: "ميناء الصليف", code: "SLF-02" },
  { href: "/ports/sanaa-airport", title: "مطار صنعاء الدولي", code: "SAH-03" },
  {
    href: "/ports/customs-centers",
    title: "المراكز والمنافذ الجمركية والبرية المعتمدة",
    code: "CTR-04",
  },
] as const;

export const NAV_SERVICES = [
  {
    href: "/services/container-clearance",
    title: "تخليص الحاويات",
    code: "SRV-01",
  },
  {
    href: "/services/customs-declarations",
    title: "البيانات والتصاريح والإعفاءات وشهادات المنشأ",
    shortTitle: "البيانات والتصاريح والإعفاءات",
    code: "SRV-02",
  },
  {
    href: "/services/customs-tariff",
    title: "الرسوم والتعرفة الجمركية",
    code: "SRV-03",
  },
  {
    href: "/services/import-export-transit",
    title: "الاستيراد والتصدير والترانزيت والنقل اللوجستي",
    shortTitle: "الاستيراد والتصدير والترانزيت",
    code: "SRV-04",
  },
] as const;
