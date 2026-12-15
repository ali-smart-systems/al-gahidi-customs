import Image from "next/image";
import Link from "next/link";
import { PORTS_LIST, type PortDetail } from "@/lib/ports-data";
import { SERVICES_LIST } from "@/lib/services-data";
import { buildSubpageJsonLd } from "@/lib/seo";
import {
  LOGO_IMAGE,
  PHONE_CONTACTS,
  SITE_CONFIG,
  buildPageWhatsAppUrl,
} from "@/lib/site-config";
import { FaqAccordion } from "./FaqAccordion";
import { OfficialNumbersGrid } from "./OfficialNumbersGrid";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  DocumentCheckIcon,
  FacebookIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from "./Icons";

export function PortPageTemplate({ port }: { port: PortDetail }) {
  const recommendedPhone =
    PHONE_CONTACTS[port.recommendedPhoneIndex] ?? PHONE_CONTACTS[0];
  const pageWhatsAppUrl = buildPageWhatsAppUrl(
    port.pageName,
    recommendedPhone.whatsappDigits
  );
  const otherPorts = PORTS_LIST.filter((p) => p.slug !== port.slug);

  const jsonLd = buildSubpageJsonLd({
    path: port.href,
    sectionLabel: "الموانئ والمنافذ الجمركية",
    pageTitle: port.title,
    description: port.metaDescription,
    serviceType: `التخليص الجمركي في ${port.shortTitle}`,
    faqs: port.faqs,
  });

  return (
    <div className="bg-[#f6f8fc]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Split Operations Subpage Hero */}
      <section className="relative overflow-hidden bg-[#0b1430] text-white">
        <div className="bg-navy-grid">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            {/* Breadcrumb */}
            <nav
              aria-label="مسار الصفحة"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
            >
              <Link href="/" className="hover:text-[#f0b44a]">
                الرئيسية
              </Link>
              <span className="text-slate-500">/</span>
              <Link href="/#ports" className="hover:text-[#f0b44a]">
                الموانئ والمنافذ
              </Link>
              <span className="text-slate-500">/</span>
              <span className="font-bold text-[#f0b44a]">
                {port.shortTitle}
              </span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-md bg-[#df9826] px-2.5 py-1 font-mono text-xs font-black text-[#0b1430]">
                    {port.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-[#f0b44a]">
                    <MapPinIcon className="h-3.5 w-3.5" />
                    {port.badge}
                  </span>
                </div>

                <h1 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                  {port.title}
                </h1>
                <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-200 sm:text-base">
                  {port.heroSummary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={pageWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#df9826] px-6 py-3.5 text-sm font-black text-[#0b1430] shadow-lg transition hover:bg-[#f0b44a]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>اطلب تخليص {port.shortTitle} عبر واتساب</span>
                  </a>
                  <a
                    href={recommendedPhone.telHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                  >
                    <PhoneIcon className="h-4 w-4 text-[#f0b44a]" />
                    <span>اتصال مباشر:</span>
                    <span dir="ltr" className="font-mono font-extrabold">
                      {recommendedPhone.local}
                    </span>
                  </a>
                </div>
              </div>

              {/* Official Identity & Port Dispatch Card */}
              <div className="lg:col-span-4">
                <div className="rounded-3xl border border-[#df9826]/40 bg-[#132048]/95 p-6 shadow-2xl">
                  <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#df9826] bg-white">
                      <Image
                        src={LOGO_IMAGE.src}
                        alt={LOGO_IMAGE.alt}
                        width={LOGO_IMAGE.width}
                        height={LOGO_IMAGE.height}
                        sizes="64px"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-white">
                        {SITE_CONFIG.nameAr}
                      </p>
                      <p className="font-mono text-[11px] text-[#f0b44a]">
                        {SITE_CONFIG.nameEn}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-300">
                        {port.categoryLabel}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                      <span className="text-slate-300">الموقع:</span>
                      <span className="font-bold text-white">
                        {port.shortTitle}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                      <span className="text-slate-300">المقر الرئيسي:</span>
                      <span className="font-bold text-[#f0b44a]">
                        {SITE_CONFIG.headquarters}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                      <span className="text-slate-300">خط المتابعة:</span>
                      <a
                        href={recommendedPhone.telHref}
                        dir="ltr"
                        className="font-mono font-extrabold text-white hover:text-[#f0b44a]"
                      >
                        {recommendedPhone.international}
                      </a>
                    </div>
                  </div>

                  <a
                    href={SITE_CONFIG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-bold text-slate-200 transition hover:border-[#df9826] hover:text-[#f0b44a]"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#f0b44a]" />
                    <span>صفحة فيسبوك الرسمية</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Editorial Overview + Capabilities */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fdf3df] px-3.5 py-1 text-xs font-extrabold text-[#9a5f08]">
              <ShieldCheckIcon className="h-4 w-4" />
              <span>خبرة ميدانية معتمدة لدى الجمارك اليمنية</span>
            </span>
            <h2 className="text-2xl font-black text-[#132048] sm:text-3xl">
              خدمات المخلص الجمركي في {port.shortTitle}
            </h2>
            <div className="space-y-4 text-sm leading-8 text-slate-700 sm:text-base">
              {port.overviewParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {port.keyCapabilities.map((cap, index) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-[#dfe5f0] bg-white p-5 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#132048] font-mono text-xs font-extrabold text-[#f0b44a]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-[#132048]">
                      {cap.title}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-slate-600 sm:text-sm">
                      {cap.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cargo Types & Required Documents */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#dfe5f0] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-black text-[#132048]">
              أنواع الشحنات والبضائع التي نخلصها في {port.shortTitle}
            </h2>
            <ul className="mt-5 space-y-3">
              {port.cargoTypes.map((cargo) => (
                <li
                  key={cargo}
                  className="flex items-start gap-3 rounded-xl bg-[#f8fafe] p-3 text-sm font-semibold text-[#132048]"
                >
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#df9826]" />
                  <span>{cargo}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#132048] bg-[#132048] p-6 text-white sm:p-8">
            <div className="flex items-center gap-2.5">
              <DocumentCheckIcon className="h-6 w-6 text-[#f0b44a]" />
              <h2 className="text-xl font-black text-white">
                المستندات المطلوبة للتخليص في {port.shortTitle}
              </h2>
            </div>
            <ul className="mt-5 space-y-3">
              {port.requiredDocuments.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-100"
                >
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#f0b44a]" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5 text-xs text-slate-300">
              <span className="font-bold text-[#f0b44a]">
                المدن المرتبطة بالنقل والتسليم:
              </span>
              {port.connectedCities.map((city) => (
                <span
                  key={city}
                  className="rounded-md bg-white/10 px-2.5 py-1 font-semibold text-white"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Operational Timeline */}
        <section>
          <div className="mb-6">
            <p className="text-xs font-extrabold text-[#b8740e]">
              مسار المعاملة الجمركية
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#132048] sm:text-3xl">
              خطوات التخليص الجمركي في {port.shortTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {port.workflowSteps.map((step) => (
              <div
                key={step.code}
                className="relative rounded-2xl border border-[#dfe5f0] bg-white p-5 shadow-xs"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#fdf3df] font-mono text-sm font-black text-[#b8740e]">
                  {step.code}
                </span>
                <h3 className="mt-4 text-base font-extrabold text-[#132048]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Official Numbers Band with Page-Specific WhatsApp */}
        <section className="rounded-3xl border border-[#dfe5f0] bg-white p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#b8740e]">
                أرقام مخلصين جمركيين معتمدين • {SITE_CONFIG.nameAr}
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#132048]">
                تواصل مباشر لبدء التخليص في {port.shortTitle}
              </h2>
            </div>
            <a
              href={pageWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-500"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>مراسلة واتساب باسم صفحة {port.shortTitle}</span>
            </a>
          </div>
          <OfficialNumbersGrid pageTitle={port.pageName} compact />
        </section>

        {/* FAQ Section */}
        <section>
          <div className="mb-6">
            <p className="text-xs font-extrabold text-[#b8740e]">
              أسئلة شائعة حول {port.shortTitle}
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#132048]">
              إجابات سريعة للمستوردين والتجار
            </h2>
          </div>
          <FaqAccordion items={port.faqs} />
        </section>

        {/* Related Ports & Services Cross-Navigation */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#dfe5f0] bg-white p-6">
            <h2 className="text-lg font-black text-[#132048]">
              موانئ ومنافذ جمركية أخرى نغطيها
            </h2>
            <div className="mt-4 space-y-2.5">
              {otherPorts.map((other) => (
                <Link
                  key={other.href}
                  href={other.href}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#f8fafe] px-4 py-3 text-sm font-bold text-[#132048] transition hover:border-[#df9826] hover:bg-[#fdf3df]/50"
                >
                  <div>
                    <span>{other.title}</span>
                    <span className="mr-2 font-mono text-[10px] text-slate-500">
                      {other.code}
                    </span>
                  </div>
                  <ArrowLeftIcon className="h-4 w-4 text-[#b8740e]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#dfe5f0] bg-white p-6">
            <h2 className="text-lg font-black text-[#132048]">
              خدمات جمركية ولوجستية مرتبطة
            </h2>
            <div className="mt-4 space-y-2.5">
              {SERVICES_LIST.map((srv) => (
                <Link
                  key={srv.href}
                  href={srv.href}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#f8fafe] px-4 py-3 text-sm font-bold text-[#132048] transition hover:border-[#df9826] hover:bg-[#fdf3df]/50"
                >
                  <span>{srv.shortTitle}</span>
                  <ArrowLeftIcon className="h-4 w-4 text-[#b8740e]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
