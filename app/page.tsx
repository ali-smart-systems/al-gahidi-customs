import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  HOME_METADATA_DESCRIPTION,
  HOME_METADATA_TITLE,
  buildHomepageJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import {
  LOGO_IMAGE,
  NAV_PORTS,
  PHONE_CONTACTS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import { SERVICES_LIST } from "@/lib/services-data";
import type { PageFaqItem } from "@/lib/ports-data";
import { PortsInteractiveShowcase } from "@/components/PortsInteractiveShowcase";
import { QuickClearanceBuilder } from "@/components/QuickClearanceBuilder";
import { OfficialNumbersGrid } from "@/components/OfficialNumbersGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  AnchorIcon,
  ArrowLeftIcon,
  CalculatorIcon,
  CheckCircleIcon,
  ContainerIcon,
  DocumentCheckIcon,
  FacebookIcon,
  MapPinIcon,
  PhoneIcon,
  PlaneIcon,
  ShieldCheckIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: HOME_METADATA_TITLE,
  description: HOME_METADATA_DESCRIPTION,
  path: "/",
});

const ALL_CARGO_SECTORS = [
  {
    code: "SEC-01",
    title: "الحاويات والبضائع العامة",
    summary:
      "تخليص حاويات 20 و40 قدم، الشحنات المجمعة (LCL)، الأثاث، والسلع التجارية المتنوعة بمختلف الأنشطة.",
    href: "/services/container-clearance",
  },
  {
    code: "SEC-02",
    title: "المواد الغذائية والاستهلاكية",
    summary:
      "الحبوب، السكر، الزيوت، السلع التموينية، والحاويات المبردة والمجمدة مع متابعة المواصفات والصحة.",
    href: "/ports/salif",
  },
  {
    code: "SEC-03",
    title: "الأجهزة والمعدات والإلكترونيات",
    summary:
      "الأجهزة الكهربائية، الإلكترونيات، منظومات الطاقة الشمسية والبطاريات، وخطوط الإنتاج الصناعية.",
    href: "/services/customs-tariff",
  },
  {
    code: "SEC-04",
    title: "السيارات والآليات وقطع الغيار",
    summary:
      "تخليص وترسيم السيارات والمركبات والمعدات الثقيلة والآليات الزراعية وقطع الغيار والإطارات.",
    href: "/ports/customs-centers",
  },
  {
    code: "SEC-05",
    title: "المنسوجات والملابس والمفروشات",
    summary:
      "الأقمشة، الغزول، الملابس الجاهزة، الأحذية، المفروشات، ومدخلات معامل ومصانع النسيج.",
    href: "/services/container-clearance",
  },
  {
    code: "SEC-06",
    title: "الكيماويات والمواد الصناعية",
    summary:
      "المواد الكيماوية الصناعية والزراعية المرخصة، المواد الخام، والبلاستيك ومستلزمات التصنيع.",
    href: "/services/customs-declarations",
  },
  {
    code: "SEC-07",
    title: "الأدوية والمستلزمات الطبية وطب الأسنان",
    summary:
      "الأدوية واللقاحات والمستلزمات والأجهزة الطبية ومستلزمات عيادات ومختبرات طب الأسنان بسلسلة تبريد محمية.",
    href: "/ports/sanaa-airport",
  },
  {
    code: "SEC-08",
    title: "مواد البناء والحديد والخشب والمصنعات",
    summary:
      "حديد التسليح، الأخشاب والألواح، السيراميك، السباكة، ومواد التشطيب والمصنعات المعدنية والإنشائية.",
    href: "/ports/hodeidah",
  },
] as const;

const PORT_HUB_CARDS = [
  {
    code: "HDH-01",
    href: "/ports/hodeidah",
    title: "ميناء الحديدة",
    badge: "ميناء بحري رئيسي • المقر الرئيسي",
    summary:
      "تخليص الحاويات الجافة والمبردة والبضائع العامة ومواد البناء والحديد والخشب والأدوية والسلع التجارية من مقرنا في الحديدة - شارع الميناء.",
    icon: "anchor",
  },
  {
    code: "SLF-02",
    href: "/ports/salif",
    title: "ميناء الصليف",
    badge: "ميناء بحري للبضائع السائبة والصب",
    summary:
      "تخليص سفن الحبوب والقمح والذرة والسكر والأسمنت والحديد والخشب والبضائع السائبة وتنسيق التفريغ والموازين والنقل.",
    icon: "anchor",
  },
  {
    code: "SAH-03",
    href: "/ports/sanaa-airport",
    title: "مطار صنعاء الدولي",
    badge: "منفذ جمركي جوي للشحن السريع",
    summary:
      "تخليص جمركي سريع للشحن الجوي والطرود التجارية والأدوية والمستلزمات الطبية ومستلزمات طب الأسنان والإلكترونيات وقطع الغيار.",
    icon: "plane",
  },
  {
    code: "CTR-04",
    href: "/ports/customs-centers",
    title: "المراكز والمنافذ الجمركية والبرية المعتمدة",
    badge: "تغطية المنافذ البرية والمراكز الجمركية",
    summary:
      "تخليص وترسيم الشاحنات والبضائع المتنوعة والسيارات والآليات عبر المراكز والمنافذ الجمركية والبرية المعتمدة في اليمن.",
    icon: "shield",
  },
] as const;

const HOME_FAQS: PageFaqItem[] = [
  {
    question:
      "ما هي أنواع البضائع والأنشطة التجارية التي يستقبلها ويخلّصها مكتب الجهيدي للتخليص الجمركي؟",
    answer:
      "يستقبل مكتب الجهيدي للتخليص الجمركي ويخلّص جميع البضائع المستوردة والمصدّرة بمختلف الأنشطة التجارية دون استثناء، بما يشمل: الحاويات والبضائع العامة، المواد الغذائية والاستهلاكية والمبردة، الأجهزة والمعدات والإلكترونيات والطاقة، السيارات والآليات وقطع الغيار، المنسوجات والملابس، الكيماويات ومدخلات المصانع، بالإضافة إلى الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان، ومواد البناء والحديد والخشب والمصنعات.",
  },
  {
    question:
      "كيف أتواصل مع أفضل مخلص جمركي وأحصل على أرقام مخلصين جمركيين معتمدين في جميع المنافذ؟",
    answer:
      "يوفر مكتب الجهيدي للتخليص الجمركي ستة خطوط اتصال ومراسلة عبر واتساب تعمل مباشرة لخدمة المستوردين والتجار: 777131442، 781131442، 781534442، 778365758، 777741369، و775438104 (بمفتاح اليمن 967+). يقع مقرنا الرئيسي في الحديدة - شارع الميناء وتنتشر فروعنا ومناديبنا في ميناء الحديدة وميناء الصليف ومطار صنعاء الدولي والمراكز والمنافذ الجمركية والبرية المعتمدة في اليمن.",
  },
  {
    question:
      "هل تغطي خدماتكم جميع المنافذ البرية والموانئ البحرية والمراكز الجمركية المعتمدة في اليمن؟",
    answer:
      "نعم، نقدم خدمات التخليص الجمركي واللوجستي الشاملة في ميناء الحديدة وميناء الصليف ومطار صنعاء الدولي والمراكز والمنافذ الجمركية والبرية المعتمدة في اليمن دون استثناء، مع تنسيق النقل اللوجستي والتسليم المباشر للتجار والشركات في الحديدة وصنعاء وذمار وإب وتعز وحجة وعمران.",
  },
  {
    question:
      "ما هي الخدمات الجمركية واللوجستية الأساسية التي يقدمها مكتب الجهيدي؟",
    answer:
      "نقدم أربع منظومات خدمية متكاملة تغطي كل ما يحتاجه المستورد والمصدّر: تخليص الحاويات الجافة والمبردة، إعداد البيانات الجمركية والتصاريح والإعفاءات وشهادات المنشأ، استشارات وحساب الرسوم والتعرفة الجمركية وتبنيد النظام المنسق (HS Code)، وخدمات الاستيراد والتصدير والترانزيت والنقل اللوجستي.",
  },
  {
    question:
      "هل لديكم مسارات متخصصة للأدوية ومستلزمات طب الأسنان ولمواد البناء والحديد والخشب والمصنعات؟",
    answer:
      "نعم، إلى جانب تخليص كافة البضائع العامة والتجارية، نوفر مسار أولوية قصوى لتخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان (مع متابعة تصاريح الهيئة العليا للأدوية وحماية سلسلة التبريد)، ومساراً ميدانياً سريعاً لتخليص مواد البناء والحديد والخشب والمصنعات مع المواصفات والمقاييس والنقل الثقيل.",
  },
  {
    question:
      "هل يمكنني معرفة الرسوم والتعرفة الجمركية التقديرية قبل شحن البضاعة من الخارج؟",
    answer:
      "بالتأكيد. أرسل لنا الفاتورة المبدئية (Proforma Invoice) ووصف الأصناف وبلد المنشأ عبر واتساب، وسيقوم فريقنا بصفته وسيطاً ووكيلاً ومعقباً جمركياً معتمداً لدى الجمارك اليمنية بتحديد بنود التعرفة الجمركية وتزويدك بدراسة تقديرية للرسوم والتصاريح المطلوبة قبل وصول الشحنة.",
  },
];

const WORKFLOW_STAGES = [
  {
    step: "01",
    title: "تدقيق الوثائق قبل الوصول",
    description:
      "فحص بوليصة الشحن والفاتورة وقائمة التعبئة وشهادة المنشأ لجميع أصناف البضائع لتحديد بنود التعرفة الجمركية والتصاريح المطلوبة مسبقاً.",
  },
  {
    step: "02",
    title: "إذن التسليم والبيان الجمركي",
    description:
      "إصدار إذن التسليم من الوكيل الملاحي أو الجوي أو البري وإدخال البيان الجمركي بدقة عالية في أنظمة الجمارك اليمنية.",
  },
  {
    step: "03",
    title: "المعاينة والمواصفات والترسيم",
    description:
      "مرافقة لجان المعاينة والتثمين واستكمال تقارير المواصفات والمقاييس والجهات الرقابية وسداد الرسوم الرسمية.",
  },
  {
    step: "04",
    title: "الإفراج والنقل اللوجستي",
    description:
      "استلام أمر الإفراج وإخراج الحاويات أو البضائع ونقلها بأمان إلى مستودعاتك في الحديدة وصنعاء وذمار وإب وتعز وحجة وعمران.",
  },
];

function ServiceIcon({ slug }: { slug: string }) {
  switch (slug) {
    case "container-clearance":
      return <ContainerIcon className="h-6 w-6" />;
    case "customs-declarations":
      return <DocumentCheckIcon className="h-6 w-6" />;
    case "customs-tariff":
      return <CalculatorIcon className="h-6 w-6" />;
    default:
      return <TruckIcon className="h-6 w-6" />;
  }
}

function PortCardIcon({ type }: { type: "anchor" | "plane" | "shield" }) {
  if (type === "plane") return <PlaneIcon className="h-5 w-5" />;
  if (type === "shield") return <ShieldCheckIcon className="h-5 w-5" />;
  return <AnchorIcon className="h-5 w-5" />;
}

export default function HomePage() {
  const jsonLd = buildHomepageJsonLd(HOME_FAQS);
  const heroWhatsAppUrl = buildWhatsAppUrl(
    "السلام عليكم ورحمة الله، أتواصل مع مكتب الجهيدي للتخليص الجمركي من الصفحة الرئيسية لطلب خدمة تخليص جمركي."
  );

  return (
    <div className="bg-[#f6f8fc]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. SPLIT ARCHITECTURAL LOGISTICS HERO */}
      <section className="relative overflow-hidden border-b border-[#dfe5f0] bg-white">
        <div className="bg-logistics-grid">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Right Editorial Operations Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#df9826]/40 bg-[#fdf3df] px-4 py-1.5 text-xs font-extrabold text-[#132048]">
                  <span className="h-2 w-2 rounded-full bg-[#df9826]" />
                  <span>{SITE_CONFIG.fullNameAr}</span>
                </div>

                <h1 className="text-3xl font-black leading-[1.22] text-[#132048] sm:text-4xl lg:text-[42px]">
                  <span className="text-[#b8740e]">
                    مكتب الجهيدي للتخليص الجمركي والخدمات اللوجستية
                  </span>
                  <span className="mt-1.5 block">
                    في جميع المنافذ البرية والموانئ البحرية المعتمدة
                  </span>
                </h1>

                <p className="max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
                  بصفتنا شركة تخليص جمركي ووكيل جمركي ووسيط جمركي معتمد لدى{" "}
                  <strong className="text-[#132048]">الجمارك اليمنية</strong>،
                  نستقبل ونخلّص{" "}
                  <strong className="text-[#132048]">
                    جميع البضائع المستوردة بمختلف الأنشطة التجارية
                  </strong>{" "}
                  — الحاويات، البضائع العامة، المواد الغذائية والاستهلاكية،
                  الأجهزة والمعدات، الإلكترونيات، السيارات وقطع الغيار،
                  المنسوجات، الكيماويات، بالإضافة إلى الأدوية والمستلزمات الطبية
                  وطب الأسنان ومواد البناء والحديد والخشب والمصنعات — عبر مقرنا
                  الرئيسي في{" "}
                  <strong className="text-[#132048]">
                    الحديدة - شارع الميناء
                  </strong>{" "}
                  وفروعنا في ميناء الحديدة وميناء الصليف ومطار صنعاء الدولي
                  وكافة المراكز والمنافذ البرية والبحرية المعتمدة في اليمن.
                </p>

                {/* Primary Hero CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={heroWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#132048] px-6 py-4 text-sm font-black text-white shadow-lg transition hover:bg-[#1c2e63]"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#f0b44a]" />
                    <span>ابدأ التخليص عبر واتساب فوراً</span>
                  </a>
                  <Link
                    href="#quick-request"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-[#df9826] bg-[#fdf3df] px-6 py-3.5 text-sm font-black text-[#132048] transition hover:bg-[#df9826] hover:text-[#0b1430]"
                  >
                    <CalculatorIcon className="h-5 w-5" />
                    <span>تجهيز طلب تخليص سريع</span>
                  </Link>
                </div>

                {/* Live Hub Quick Links */}
                <div className="pt-2">
                  <p className="mb-2.5 text-xs font-extrabold text-slate-500">
                    وصول مباشر إلى صفحات الموانئ والمنافذ والمطار المعتمدة:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {NAV_PORTS.map((port) => (
                      <Link
                        key={port.href}
                        href={port.href}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#dfe5f0] bg-white px-3.5 py-2 text-xs font-extrabold text-[#132048] shadow-2xs transition hover:border-[#df9826] hover:bg-[#132048] hover:text-white"
                      >
                        <span className="font-mono text-[10px] text-[#b8740e]">
                          {port.code}
                        </span>
                        <span>{port.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Left Brand & Dispatch Control Panel */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-3xl border-2 border-[#df9826]/60 bg-[#0b1430] p-6 text-white shadow-2xl sm:p-7">
                  <div className="bg-navy-grid absolute inset-0 opacity-60 pointer-events-none" />
                  <div className="relative space-y-5">
                    {/* Official Emblem Showcase */}
                    <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:gap-5 sm:text-right">
                      <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-4 border-[#df9826] bg-white shadow-xl">
                        <Image
                          src={LOGO_IMAGE.src}
                          alt={LOGO_IMAGE.alt}
                          width={LOGO_IMAGE.width}
                          height={LOGO_IMAGE.height}
                          sizes="144px"
                          preload
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="mt-4 sm:mt-0">
                        <span className="inline-block rounded bg-[#df9826] px-2.5 py-0.5 font-mono text-[10px] font-black text-[#0b1430]">
                          OFFICIAL BROKERAGE
                        </span>
                        <h2 className="mt-2 text-xl font-black text-white">
                          {SITE_CONFIG.nameAr}
                        </h2>
                        <p className="font-mono text-xs font-semibold text-[#f0b44a]">
                          {SITE_CONFIG.nameEn}
                        </p>
                        <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-300 sm:justify-start">
                          <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#f0b44a]" />
                          <span>{SITE_CONFIG.headquarters}</span>
                        </p>
                      </div>
                    </div>

                    {/* All 6 Official Numbers Dispatch Matrix */}
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="mb-3 flex items-center justify-between text-xs">
                        <span className="font-extrabold text-[#f0b44a]">
                          خطوط التواصل المباشرة (967+)
                        </span>
                        <span className="font-mono text-[10px] text-slate-300">
                          CALL / WHATSAPP
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {PHONE_CONTACTS.map((phone, idx) => (
                          <div
                            key={phone.local}
                            className={`flex items-center justify-between rounded-xl border bg-[#132048]/80 px-3 py-2 ${
                              idx === 0
                                ? "border-[#df9826]/60"
                                : "border-white/10"
                            }`}
                          >
                            <a
                              href={phone.telHref}
                              dir="ltr"
                              className="font-mono text-sm font-black text-white hover:text-[#f0b44a]"
                            >
                              {phone.local}
                            </a>
                            <div className="flex items-center gap-1.5">
                              <a
                                href={phone.telHref}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-[#df9826] hover:text-[#0b1430]"
                                aria-label={`اتصال ${phone.local}`}
                              >
                                <PhoneIcon className="h-3.5 w-3.5" />
                              </a>
                              <a
                                href={buildWhatsAppUrl(
                                  `السلام عليكم، أتواصل مع مكتب الجهيدي للتخليص الجمركي عبر الرقم ${phone.local}.`,
                                  phone.whatsappDigits
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
                                aria-label={`واتساب ${phone.local}`}
                              >
                                <WhatsAppIcon className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Official Facebook Strip */}
                    <a
                      href={SITE_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl border border-[#df9826]/40 bg-[#df9826]/15 px-4 py-2.5 text-xs font-extrabold text-[#f0b44a] transition hover:bg-[#df9826] hover:text-[#0b1430]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FacebookIcon className="h-4 w-4" />
                        <span>
                          الحساب الرسمي للجهيدي للتخليص الجمركي على فيسبوك
                        </span>
                      </span>
                      <ArrowLeftIcon className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL METRICS BAR */}
      <section className="bg-[#132048] text-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-mono text-2xl font-black text-[#f0b44a] sm:text-3xl">
                ALL
              </p>
              <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                جميع البضائع والأنشطة التجارية
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                حاويات، غذائية، أجهزة، سيارات، أدوية، مواد بناء وغيرها
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-mono text-2xl font-black text-[#f0b44a] sm:text-3xl">
                360°
              </p>
              <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                تخليص بحري وجوي وبري شامل
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                جميع المنافذ البرية والموانئ البحرية والمطار والمراكز المعتمدة
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-mono text-2xl font-black text-[#f0b44a] sm:text-3xl">
                06
              </p>
              <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                خطوط اتصال وواتساب مباشرة
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                استجابة فورية للمستوردين والمصدرين والتجار
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-mono text-2xl font-black text-[#f0b44a] sm:text-3xl">
                100%
              </p>
              <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                شفافية في الرسوم والبيانات
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                تسليم أصول البيانات والسندات الرسمية للعميل
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPREHENSIVE ALL-GOODS & COMMERCIAL SECTORS SECTION */}
      <section
        id="all-goods"
        className="border-b border-[#dfe5f0] bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf3df] px-3.5 py-1 text-xs font-extrabold text-[#9a5f08]">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                <span>تخليص شامل لكافة القطاعات والأنشطة التجارية</span>
              </span>
              <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl lg:text-4xl">
                نستقبل ونخلّص جميع البضائع بمختلف أنواعها
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600">
              لا يقتصر عمل مكتب الجهيدي للتخليص الجمركي على صنف واحد؛ بل نخدم
              المستوردين والمصدرين والمصانع والتجار في جميع القطاعات التجارية
              والصناعية والطبية والإنشائية والغذائية.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_CARGO_SECTORS.map((sector) => (
              <article
                key={sector.code}
                className="group flex flex-col justify-between rounded-2xl border border-[#dfe5f0] bg-[#f8fafe] p-5 transition hover:border-[#df9826] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#132048] text-[#f0b44a] transition group-hover:bg-[#df9826] group-hover:text-[#0b1430]">
                      <CheckCircleIcon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] font-bold text-slate-500">
                      {sector.code}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-black text-[#132048]">
                    {sector.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {sector.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3">
                  <Link
                    href={sector.href}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#132048] hover:text-[#b8740e]"
                  >
                    <span>التفاصيل</span>
                    <ArrowLeftIcon className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `السلام عليكم، أتواصل مع مكتب الجهيدي للتخليص الجمركي بخصوص تخليص شحنة: ${sector.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 hover:text-emerald-600"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>واتساب</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Open Invitation Banner for Any Commercial Activity */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#df9826]/40 bg-[#fdf3df]/70 p-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-black text-[#132048]">
                لديك شحنة أخرى أو نشاط تجاري خاص؟
              </h3>
              <p className="mt-1 text-xs leading-6 text-slate-700 sm:text-sm">
                مهما كان نوع بضاعتك أو نشاطك التجاري أو حجم شحنتك، ندرس
                الفاتورة وبند التعرفة الجمركية وننهي المعاملة من لحظة الشحن حتى
                التسليم.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="#quick-request"
                className="inline-flex items-center gap-2 rounded-xl bg-[#132048] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#1c2e63] sm:text-sm"
              >
                <CalculatorIcon className="h-4 w-4 text-[#f0b44a]" />
                <span>تجهيز طلب لأي بضاعة</span>
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "السلام عليكم، أود الاستفسار عن تخليص شحنة تجارية عبر مكتب الجهيدي للتخليص الجمركي."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-500 sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>استشارة فورية عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES MATRIX SECTION (ALL 4 CORE SERVICES) */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#132048] px-3.5 py-1 text-xs font-extrabold text-[#f0b44a]">
              <ShieldCheckIcon className="h-3.5 w-3.5" />
              <span>خدمات جمركية ولوجستية متكاملة</span>
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl lg:text-4xl">
              جميع خدمات مكتب الجهيدي للتخليص الجمركي
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600">
            استعرض منظوماتنا الأربع المتكاملة: تخليص الحاويات، البيانات الجمركية
            والتصاريح والإعفاءات وشهادات المنشأ، الرسوم والتعرفة الجمركية،
            وخدمات الاستيراد والتصدير والترانزيت والنقل اللوجستي.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col justify-between rounded-3xl border border-[#dfe5f0] bg-white p-6 transition hover:border-[#df9826] hover:shadow-xl sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#132048] text-[#f0b44a] transition group-hover:bg-[#df9826] group-hover:text-[#0b1430]">
                    <ServiceIcon slug={service.slug} />
                  </span>
                  <span className="rounded-lg border border-[#dfe5f0] bg-[#f8fafe] px-2.5 py-1 font-mono text-xs font-bold text-[#132048]">
                    {service.code}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-black text-[#132048]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-600">
                  {service.heroSummary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-200/70 pt-4">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item.title}
                      className="flex items-center gap-2 text-xs font-bold text-[#132048] sm:text-sm"
                    >
                      <CheckCircleIcon className="h-4 w-4 shrink-0 text-[#df9826]" />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#132048] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#1c2e63] sm:text-sm"
                >
                  <span>استعراض تفاصيل الخدمة</span>
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `السلام عليكم، أتواصل مع مكتب الجهيدي للتخليص الجمركي للاستفسار عن: ${service.pageName}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600/30 bg-emerald-50 px-4 py-2.5 text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-600 hover:text-white sm:text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>اطلب عبر واتساب</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. ALL PORTS, LAND CROSSINGS, AIRPORT & CUSTOMS CENTERS */}
      <section
        id="ports"
        className="border-y border-[#dfe5f0] bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf3df] px-3.5 py-1 text-xs font-extrabold text-[#9a5f08]">
                <MapPinIcon className="h-3.5 w-3.5" />
                <span>التغطية الشاملة للمنافذ البرية والموانئ البحرية</span>
              </span>
              <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl lg:text-4xl">
                الموانئ والمنافذ البرية والمطار والمراكز الجمركية المعتمدة
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600">
              نباشر التخليص الجمركي ميدانياً في ميناء الحديدة وميناء الصليف
              ومطار صنعاء الدولي والمراكز والمنافذ الجمركية والبرية المعتمدة في
              اليمن دون استثناء.
            </p>
          </div>

          {/* Direct Overview Grid of All 4 Hub Pages */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PORT_HUB_CARDS.map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#dfe5f0] bg-[#f8fafe] p-5 transition hover:border-[#df9826] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#132048] text-[#f0b44a] transition group-hover:bg-[#df9826] group-hover:text-[#0b1430]">
                      <PortCardIcon type={hub.icon} />
                    </span>
                    <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-slate-500 border border-slate-200">
                      {hub.code}
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] font-bold text-[#b8740e]">
                    {hub.badge}
                  </p>
                  <h3 className="mt-1 text-base font-black text-[#132048]">
                    {hub.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {hub.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#132048] group-hover:text-[#b8740e]">
                  <span>فتح صفحة المنفذ</span>
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          {/* Comprehensive Nationwide Ports & Land Crossings Coverage Banner */}
          <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#df9826]/40 bg-[#0b1430] p-6 text-white sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <span className="inline-block rounded bg-[#df9826] px-2.5 py-0.5 text-[11px] font-black text-[#0b1430]">
                تغطية شاملة بدون استثناء
              </span>
              <h3 className="text-lg font-black text-white">
                نغطي أيضاً جميع المنافذ البرية والموانئ البحرية والمراكز الجمركية
                المعتمدة الأخرى في اليمن
              </h3>
              <p className="text-xs leading-6 text-slate-300 sm:text-sm">
                أينما وصلت شحنتك — بحراً أو جواً أو براً — يتابع فريقنا ومناديبنا
                إجراءات التخليص والترسيم والتسليم إلى الحديدة وصنعاء وذمار وإب
                وتعز وحجة وعمران وبقية المحافظات.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                "السلام عليكم، أستفسر عن التخليص الجمركي عبر المنافذ البرية والموانئ البحرية والمراكز الجمركية المعتمدة."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#df9826] px-5 py-3 text-xs font-black text-[#0b1430] transition hover:bg-[#f0b44a] sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>تأكيد التخليص لمنفذك</span>
            </a>
          </div>

          {/* Interactive Detailed Explorer */}
          <PortsInteractiveShowcase />
        </div>
      </section>

      {/* 6. INTERACTIVE QUICK CLEARANCE BUILDER */}
      <section
        id="quick-request"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf3df] px-3.5 py-1 text-xs font-extrabold text-[#9a5f08]">
            <CalculatorIcon className="h-3.5 w-3.5" />
            <span>خدمة تفاعلية فورية لجميع الأنشطة التجارية</span>
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl lg:text-4xl">
            جهّز طلب التخليص الجمركي لأي بضاعة وأرسله عبر واتساب
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-slate-600">
            اختر الميناء أو المنفذ والخدمة ونوع البضاعة ومدينة التسليم لتظهر لك
            المستندات المطلوبة فوراً ويتم توجيه طلبك إلى الرقم المختص في مكتب
            الجهيدي.
          </p>
        </div>

        <QuickClearanceBuilder />
      </section>

      {/* 7. WORKFLOW & WHY AL-GAHIDI SECTION */}
      <section className="border-y border-[#dfe5f0] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block rounded-full bg-[#132048] px-3.5 py-1 text-xs font-extrabold text-[#f0b44a]">
                لماذا يختار التجار مكتب الجهيدي؟
              </span>
              <h2 className="text-2xl font-black leading-snug text-[#132048] sm:text-3xl">
                مخلص جمركي يجمع بين الخبرة الميدانية والشمولية لكل القطاعات
              </h2>
              <p className="text-sm leading-8 text-slate-600">
                في عالم الاستيراد والتصدير، الفارق بين شحنة تُفرج بسلاسة وشحنة
                تتراكم عليها الأرضيات هو وجود{" "}
                <strong className="text-[#132048]">
                  مخلص جمركي ومعقب جمركي محترف
                </strong>{" "}
                يتابع معاملاتك الجمركية داخل الدوائر المختصة لحظة بلحظة. مكتب
                الجهيدي للتخليص الجمركي يضع خبرته الطويلة في{" "}
                <strong className="text-[#132048]">الجمارك اليمنية</strong> بين
                يديك لإنجاز تخليص الجمارك لجميع البضائع بأعلى كفاءة وشفافية.
              </p>
              <div className="rounded-2xl border border-[#df9826]/40 bg-[#fdf3df]/70 p-4 text-xs leading-7 text-[#132048]">
                <strong className="block text-sm font-black">
                  تغطية لوجستية تمتد من جميع الموانئ والمنافذ إلى باب مستودعك:
                </strong>
                الحديدة • ميناء الحديدة • ميناء الصليف • مطار صنعاء الدولي •
                المراكز والمنافذ البرية المعتمدة • صنعاء • ذمار • إب • تعز • حجة
                • عمران.
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {WORKFLOW_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-2xl border border-[#dfe5f0] bg-[#f8fafe] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#132048] font-mono text-sm font-black text-[#f0b44a]">
                      {stage.step}
                    </span>
                    <span className="h-0.5 flex-1 mx-3 bg-gradient-to-l from-[#df9826]/60 to-transparent" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[#132048]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. OFFICIAL CONTACT DIRECTORY, NUMBERS & QR CODE */}
      <section
        id="contact-directory"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf3df] px-3.5 py-1 text-xs font-extrabold text-[#9a5f08]">
              <PhoneIcon className="h-3.5 w-3.5" />
              <span>أرقام مخلصين جمركيين معتمدين • تواصل مباشر</span>
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl lg:text-4xl">
              الأرقام الرسمية لمكتب الجهيدي للتخليص الجمركي
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-slate-600">
            جميع أرقام التواصل الرسمية الستة لمكتب الجهيدي متاحة للاتصال المباشر
            والمراسلة عبر واتساب بمفتاح اليمن (967+) لمتابعة معاملاتكم الجمركية
            في كافة المنافذ والموانئ.
          </p>
        </div>

        <OfficialNumbersGrid />
      </section>

      {/* 9. FAQ SECTION */}
      <section id="faq" className="border-t border-[#dfe5f0] bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full bg-[#132048] px-3.5 py-1 text-xs font-extrabold text-[#f0b44a]">
              الأسئلة الشائعة حول التخليص الجمركي
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl">
              إجابات وافية لكل ما يهم المستورد والمصدر
            </h2>
          </div>

          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </div>
  );
}
