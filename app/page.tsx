import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildHomepageJsonLd, buildPageMetadata } from "@/lib/seo";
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
  ArrowLeftIcon,
  CalculatorIcon,
  CheckCircleIcon,
  ContainerIcon,
  DocumentCheckIcon,
  FacebookIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export const metadata: Metadata = buildPageMetadata({
  title:
    "الجهيدي للتخليص الجمركي | تخليص الأدوية ومستلزمات الأسنان ومواد البناء في ميناء الحديدة وصنعاء",
  description:
    "مكتب الجهيدي للتخليص الجمركي ولخدمات اللوجستية المتكاملة (Al-Gahidi Customs Clearance) في الحديدة - شارع الميناء: تخليص جمركي، تخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان، وتخليص مواد البناء والحديد والخشب والمصنعات والحاويات في ميناء الحديدة وميناء الصليف ومطار صنعاء الدولي والمراكز الجمركية.",
  path: "/",
});

const HOME_FAQS: PageFaqItem[] = [
  {
    question:
      "كيف أتواصل مع أفضل مخلص جمركي وأحصل على أرقام مخلصين جمركيين معتمدين في الحديدة وصنعاء؟",
    answer:
      "يوفر مكتب الجهيدي للتخليص الجمركي ستة خطوط اتصال ومراسلة عبر واتساب تعمل مباشرة لخدمة المستوردين والتجار: 777131442، 781131442، 781534442، 778365758، 777741369، و775438104 (بمفتاح اليمن 967+). يقع مقرنا الرئيسي في الحديدة - شارع الميناء وتنتشر فروعنا ومناديبنا في ميناء الحديدة وميناء الصليف ومطار صنعاء الدولي والمراكز الجمركية المعتمدة.",
  },
  {
    question:
      "هل يتخصص مكتب الجهيدي في تخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان؟",
    answer:
      "نعم، يُعد تخليص الأدوية والمستلزمات الطبية ومستلزمات وأجهزة طب الأسنان من أبرز تخصصاتنا الأكثر طلباً في مطار صنعاء الدولي وميناء الحديدة والمراكز الجمركية، حيث نتابع تصاريح الهيئة العليا للأدوية والمستلزمات الطبية، ونحافظ على سلسلة التبريد للشحنات المبردة، وننجز الإفراج الجمركي بأقصى سرعة ممكنة.",
  },
  {
    question:
      "هل تخلصون شحنات مواد البناء والحديد والخشب والمصنعات في ميناء الحديدة وميناء الصليف؟",
    answer:
      "نعم، نمتلك خبرة ميدانية واسعة في تخليص مواد البناء والحديد والخشب والألواح والمصنعات المعدنية والإنشائية ومواد التشطيب سواء عبر الحاويات أو البضائع السائبة، مع استكمال تقارير المواصفات والمقاييس وتنسيق النقل الثقيل من ميناء الحديدة وميناء الصليف إلى الحديدة وصنعاء وذمار وإب وتعز وحجة وعمران.",
  },
  {
    question:
      "ما هي أبرز الخدمات التي يقدمها مكتب الجهيدي للتخليص الجمركي ولخدمات اللوجستية المتكاملة؟",
    answer:
      "نقدم باقة شاملة من الخدمات الجمركية واللوجستية تشمل: تخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان، تخليص مواد البناء والحديد والخشب والمصنعات، تخليص الحاويات الجافة والمبردة، إعداد البيانات الجمركية واستخراج التصاريح والإعفاءات وشهادات المنشأ، استشارات الرسوم والتعرفة الجمركية وتبنيد HS Code، وخدمات الاستيراد والتصدير والترانزيت والنقل اللوجستي.",
  },
  {
    question:
      "هل يعمل مكتب الجهيدي كوكيل جمركي ومعقب جمركي معتمد لدى الجمارك اليمنية؟",
    answer:
      "نعم، نعمل كشركة تخليص جمركي ووكيل جمركي ووسيط جمركي ومعقب جمركي متمرس في كافة معاملات الجمارك اليمنية، ونتولى متابعة جمرك ميناء الحديدة، وجمرك ميناء الصليف، وجمرك مطار صنعاء الدولي، والمراكز الجمركية المعتمدة وفق القوانين واللوائح الرسمية.",
  },
  {
    question:
      "هل يمكنني معرفة الرسوم الجمركية والتعرفة قبل شحن البضاعة من الخارج؟",
    answer:
      "بالتأكيد. أرسل لنا الفاتورة المبدئية (Proforma Invoice) ووصف الأصناف وبلد المنشأ عبر واتساب، وسيقوم فريقنا بتحديد بنود التعرفة الجمركية وتزويدك بدراسة تقديرية للرسوم والضرائب والتصاريح المطلوبة قبل وصول الشحنة لتفادي أي مفاجآت أو تأخير.",
  },
  {
    question:
      "كيف تضمنون سرعة تخليص الجمارك وتجنب غرامات الأرضيات في ميناء الحديدة وميناء الصليف؟",
    answer:
      "نبدأ بالتدقيق المسبق للبوليصة والفاتورة وقائمة التعبئة وشهادة المنشأ قبل وصول الباخرة بـ 3 إلى 5 أيام، ونستبق استخراج الموافقات اللازمة وإذن التسليم، مما يمكّن المخلص الجمركي من إنهاء البيان الجمركي والمعاينة والإفراج خلال أقصر مدة نظامية ممكنة.",
  },
  {
    question:
      "هل تقتصر خدماتكم على الحديدة أم تغطي مدناً وموانئ ومراكز أخرى؟",
    answer:
      "بالإضافة إلى مقرنا الرئيسي في الحديدة - شارع الميناء، ننجز معاملات التخليص الجمركي في ميناء الحديدة وميناء الصليف ومطار صنعاء الدولي والمراكز الجمركية المعتمدة، مع تنسيق النقل اللوجستي والتسليم المباشر للتجار والشركات في الحديدة وصنعاء وذمار وإب وتعز وحجة وعمران.",
  },
];

const WORKFLOW_STAGES = [
  {
    step: "01",
    title: "تدقيق الوثائق قبل الوصول",
    description:
      "فحص بوليصة الشحن والفاتورة وقائمة التعبئة وشهادة المنشأ لتحديد بنود التعرفة الجمركية والتصاريح المطلوبة مسبقاً.",
  },
  {
    step: "02",
    title: "إذن التسليم والبيان الجمركي",
    description:
      "إصدار إذن التسليم من الوكيل الملاحي أو الجوي وإدخال البيان الجمركي بدقة عالية في أنظمة الجمارك اليمنية.",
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

                <h1 className="text-3xl font-black leading-[1.2] text-[#132048] sm:text-4xl lg:text-5xl">
                  <span className="text-[#b8740e]">الجهيدي للتخليص الجمركي</span>
                  <span className="mt-1 block">
                    سرعة إنجاز وموثوقية كاملة في جميع المنافذ والموانئ المعتمدة
                  </span>
                </h1>

                <p className="max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
                  بصفتنا شركة تخليص جمركي ووكيل جمركي ووسيط جمركي معتمد لدى{" "}
                  <strong className="text-[#132048]">الجمارك اليمنية</strong>،
                  ندير كافة خدمات التخليص الجمركي والمعاملات الجمركية — مع تخصص
                  متقدم في{" "}
                  <strong className="text-[#132048]">
                    تخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان
                  </strong>{" "}
                  و
                  <strong className="text-[#132048]">
                    تخليص مواد البناء والحديد والخشب والمصنعات
                  </strong>{" "}
                  — من مقرنا الرئيسي في{" "}
                  <strong className="text-[#132048]">
                    الحديدة - شارع الميناء
                  </strong>{" "}
                  وفروعنا في{" "}
                  <strong className="text-[#132048]">
                    ميناء الحديدة، ميناء الصليف، مطار صنعاء الدولي، والمراكز
                    الجمركية
                  </strong>{" "}
                  لخدمة التجار في الحديدة وصنعاء وذمار وإب وتعز وحجة وعمران.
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
                    وصول مباشر إلى صفحات الموانئ والمنافذ المعتمدة:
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

                    {/* All 5 Official Numbers Dispatch Matrix */}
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
                        <span>الحساب الرسمي للجهيدي للتخليص الجمركي على فيسبوك</span>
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
                04
              </p>
              <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                موانئ ومطار ومراكز جمركية
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                الحديدة • الصليف • مطار صنعاء • المراكز المعتمدة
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
                استجابة فورية للمستوردين والتجار
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-mono text-2xl font-black text-[#f0b44a] sm:text-3xl">
                360°
              </p>
              <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                تخليص بحري وجوي وبري متكامل
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                من مراجعة الفاتورة حتى تسليم المستودع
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
                تسليم أصول البيانات والسندات الرسمية
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. TOP-DEMAND SPECIALIZATIONS SHOWCASE */}
      <section
        id="specializations"
        className="border-b border-[#dfe5f0] bg-white py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf3df] px-3.5 py-1 text-xs font-extrabold text-[#9a5f08]">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                <span>التخصصات الأكثر طلباً في مكتب الجهيدي</span>
              </span>
              <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl">
                خبرة متخصصة في القطاعات الطبية والإنشائية
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600">
              مسارات تخليص جمركي مخصصة لأكثر الشحنات حساسيةً وطلباً في ميناء
              الحديدة وميناء الصليف ومطار صنعاء الدولي والمراكز الجمركية
              المعتمدة.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Specialty 1: Medical, Pharma & Dental */}
            <article className="flex flex-col justify-between rounded-3xl border-2 border-[#132048]/15 bg-gradient-to-b from-[#f8fafe] to-white p-6 shadow-sm transition hover:border-[#df9826] hover:shadow-lg sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-lg bg-[#132048] px-3 py-1 text-xs font-extrabold text-[#f0b44a]">
                    تخصص طبي ودوائي عاجل
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-500">
                    SPEC-01
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-black text-[#132048] sm:text-2xl">
                  تخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  مسار أولوية قصوى لتخليص شحنات الأدوية والمستحضرات الصيدلانية
                  والمستلزمات والأجهزة الطبية ومستلزمات ومواد وأجهزة عيادات
                  ومختبرات طب الأسنان عبر{" "}
                  <strong className="text-[#132048]">
                    مطار صنعاء الدولي وميناء الحديدة والمراكز الجمركية
                  </strong>
                  .
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 text-xs font-bold text-[#132048] sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#df9826]" />
                    <span>
                      متابعة تصاريح الهيئة العليا للأدوية والمستلزمات الطبية
                      وشهادات التحليل والمطابقة
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#df9826]" />
                    <span>
                      حماية سلسلة التبريد للحاويات المبردة (Reefer) والشحنات
                      الجوية الحساسة للحرارة
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#df9826]" />
                    <span>
                      تخليص مستلزمات طب الأسنان، الزرعات، كراسي وأجهزة العيادات،
                      ومواد المعامل والمستشفيات
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    "السلام عليكم، أتواصل مع مكتب الجهيدي للتخليص الجمركي بخصوص تخصص: تخليص الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان.",
                    "967775438104"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#df9826] px-4 py-2.5 text-xs font-black text-[#0b1430] transition hover:bg-[#c27e12] hover:text-white sm:text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>واتساب تخليص الأدوية والأسنان</span>
                </a>
                <Link
                  href="/ports/sanaa-airport"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#132048]/20 bg-white px-4 py-2.5 text-xs font-extrabold text-[#132048] transition hover:bg-[#132048] hover:text-white sm:text-sm"
                >
                  <span>الشحن الجوي ومطار صنعاء</span>
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              </div>
            </article>

            {/* Specialty 2: Building Materials, Steel, Wood & Manufactured Goods */}
            <article className="flex flex-col justify-between rounded-3xl border-2 border-[#132048]/15 bg-gradient-to-b from-[#f8fafe] to-white p-6 shadow-sm transition hover:border-[#df9826] hover:shadow-lg sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-lg bg-[#132048] px-3 py-1 text-xs font-extrabold text-[#f0b44a]">
                    تخصص إنشائي وتجاري ثقيل
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-500">
                    SPEC-02
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-black text-[#132048] sm:text-2xl">
                  تخليص مواد البناء والحديد والخشب والمصنعات
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  تخليص جمركي سريع ومنظّم لشحنات مواد البناء والحديد والأخشاب
                  والمصنعات المعدنية والإنشائية ومواد التشطيب عبر{" "}
                  <strong className="text-[#132048]">
                    ميناء الحديدة وميناء الصليف والمراكز الجمركية المعتمدة
                  </strong>
                  ، مع تنسيق النقل الثقيل للمستودعات.
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 text-xs font-bold text-[#132048] sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#df9826]" />
                    <span>
                      تخليص حديد التسليح، الألواح والأنابيب المعدنية، الأخشاب،
                      الـ MDF، والسيراميك ومواد السباكة
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#df9826]" />
                    <span>
                      تبنيد دقيق للتعرفة الجمركية واستكمال فحوصات الهيئة اليمنية
                      للمواصفات والمقاييس
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#df9826]" />
                    <span>
                      تفادي غرامات الأرضيات وتنسيق التريلات والنقل المباشر إلى
                      الحديدة وصنعاء وذمار وإب وتعز وحجة وعمران
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    "السلام عليكم، أتواصل مع مكتب الجهيدي للتخليص الجمركي بخصوص تخصص: تخليص مواد البناء والحديد والخشب والمصنعات.",
                    "967775438104"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#df9826] px-4 py-2.5 text-xs font-black text-[#0b1430] transition hover:bg-[#c27e12] hover:text-white sm:text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>واتساب تخليص مواد البناء والحديد</span>
                </a>
                <Link
                  href="/ports/hodeidah"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#132048]/20 bg-white px-4 py-2.5 text-xs font-extrabold text-[#132048] transition hover:bg-[#132048] hover:text-white sm:text-sm"
                >
                  <span>تخليص ميناء الحديدة</span>
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PORTS & CUSTOMS HUBS EXPLORER */}
      <section id="ports" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf3df] px-3.5 py-1 text-xs font-extrabold text-[#9a5f08]">
              <MapPinIcon className="h-3.5 w-3.5" />
              <span>التغطية الجمركية والميدانية المعتمدة</span>
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl lg:text-4xl">
              الموانئ والمنافذ والمطار التي نعمل بها
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600">
            اختر الميناء أو المنفذ للاطلاع على إجراءات التخليص الجمركي، أنواع
            البضائع المخدومة، والانتقال إلى الصفحة التفصيلية لكل منفذ.
          </p>
        </div>

        <PortsInteractiveShowcase />
      </section>

      {/* 4. SERVICES MATRIX SECTION */}
      <section
        id="services"
        className="border-y border-[#dfe5f0] bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#132048] px-3.5 py-1 text-xs font-extrabold text-[#f0b44a]">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                <span>خدمات جمركية ولوجستية متكاملة</span>
              </span>
              <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl lg:text-4xl">
                خدمات مكتب الجهيدي للتخليص الجمركي
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600">
              من تخليص الحاويات والبيانات الجمركية والتصاريح والإعفاءات وشهادات
              المنشأ، إلى حساب الرسوم والتعرفة الجمركية وخدمات الاستيراد
              والتصدير والترانزيت والنقل اللوجستي.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES_LIST.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col justify-between rounded-3xl border border-[#dfe5f0] bg-[#f8fafe] p-6 transition hover:border-[#df9826] hover:bg-white hover:shadow-xl sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#132048] text-[#f0b44a] transition group-hover:bg-[#df9826] group-hover:text-[#0b1430]">
                      <ServiceIcon slug={service.slug} />
                    </span>
                    <span className="rounded-lg border border-[#dfe5f0] bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#132048]">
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
        </div>
      </section>

      {/* 5. INTERACTIVE QUICK CLEARANCE BUILDER */}
      <section
        id="quick-request"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf3df] px-3.5 py-1 text-xs font-extrabold text-[#9a5f08]">
            <CalculatorIcon className="h-3.5 w-3.5" />
            <span>خدمة تفاعلية فورية للمستوردين والمصدرين</span>
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#132048] sm:text-3xl lg:text-4xl">
            جهّز طلب التخليص الجمركي وأرسله مباشرة عبر واتساب
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-slate-600">
            حدد الميناء والخدمة ونوع الشحنة ومدينة التسليم لتظهر لك المستندات
            المطلوبة فوراً ويتم توجيه طلبك إلى الرقم المختص في مكتب الجهيدي.
          </p>
        </div>

        <QuickClearanceBuilder />
      </section>

      {/* 6. WORKFLOW & WHY AL-GAHIDI SECTION */}
      <section className="border-y border-[#dfe5f0] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block rounded-full bg-[#132048] px-3.5 py-1 text-xs font-extrabold text-[#f0b44a]">
                لماذا يختار التجار مكتب الجهيدي؟
              </span>
              <h2 className="text-2xl font-black leading-snug text-[#132048] sm:text-3xl">
                مخلص جمركي يجمع بين الخبرة الميدانية في الميناء والدقة القانونية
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
                يديك لإنجاز تخليص الجمارك بأعلى كفاءة وشفافية.
              </p>
              <div className="rounded-2xl border border-[#df9826]/40 bg-[#fdf3df]/70 p-4 text-xs leading-7 text-[#132048]">
                <strong className="block text-sm font-black">
                  تغطية لوجستية تمتد من الميناء إلى باب مستودعك:
                </strong>
                الحديدة • ميناء الحديدة • ميناء الصليف • مطار صنعاء الدولي •
                صنعاء • ذمار • إب • تعز • حجة • عمران.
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

      {/* 7. OFFICIAL CONTACT DIRECTORY & NUMBERS */}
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
            والمراسلة عبر واتساب بمفتاح اليمن (967+) لمتابعة معاملاتكم الجمركية.
          </p>
        </div>

        <OfficialNumbersGrid />
      </section>

      {/* 8. FAQ SECTION */}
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
