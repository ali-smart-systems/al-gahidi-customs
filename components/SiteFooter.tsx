import Image from "next/image";
import Link from "next/link";
import {
  LOGO_IMAGE,
  NAV_PORTS,
  NAV_SERVICES,
  PHONE_CONTACTS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import {
  FacebookIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";
import { SiteQrCode } from "./SiteQrCode";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t-4 border-[#df9826] bg-[#0b1430] text-slate-200">
      <div className="bg-navy-grid">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Official Identity */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#df9826] bg-white shadow-lg">
                  <Image
                    src={LOGO_IMAGE.src}
                    alt={LOGO_IMAGE.alt}
                    width={LOGO_IMAGE.width}
                    height={LOGO_IMAGE.height}
                    sizes="80px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-white">
                    {SITE_CONFIG.nameAr}
                  </h2>
                  <p className="font-mono text-xs font-semibold text-[#f0b44a]">
                    {SITE_CONFIG.nameEn}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">
                {SITE_CONFIG.fullNameAr}. شريكك المعتمد كمخلص جمركي ووكيل جمركي
                لتخليص الجمارك وإنهاء كافة المعاملات الجمركية للحاويات والبضائع
                في ميناء الحديدة وميناء الصليف ومطار صنعاء الدولي والمراكز
                الجمركية المعتمدة.
              </p>

              <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-4 text-xs">
                <div className="flex items-start gap-2">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#f0b44a]" />
                  <div>
                    <span className="font-bold text-white">المقر الرئيسي: </span>
                    <span className="text-slate-300">
                      {SITE_CONFIG.headquarters}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#f0b44a]" />
                  <div>
                    <span className="font-bold text-white">الفروع: </span>
                    <span className="text-slate-300">
                      {SITE_CONFIG.branches}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#df9826]/40 bg-[#df9826]/15 px-4 py-2.5 text-sm font-bold text-[#f0b44a] transition hover:bg-[#df9826] hover:text-[#0b1430]"
              >
                <FacebookIcon className="h-4 w-4" />
                <span>تابعنا على صفحتنا الرسمية في فيسبوك</span>
              </a>
            </div>

            {/* Ports & Customs Centers Links */}
            <div className="lg:col-span-2">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-white">
                <span className="h-2 w-2 rounded-xs bg-[#df9826]" />
                <span>الموانئ والمنافذ</span>
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_PORTS.map((port) => (
                  <li key={port.href}>
                    <Link
                      href={port.href}
                      className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-slate-300 transition hover:bg-white/5 hover:text-[#f0b44a]"
                    >
                      <span>{port.title}</span>
                      <span className="font-mono text-[10px] text-slate-500 group-hover:text-[#f0b44a]">
                        {port.code}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customs Services Links */}
            <div className="lg:col-span-3">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-white">
                <span className="h-2 w-2 rounded-xs bg-[#df9826]" />
                <span>الخدمات الجمركية</span>
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_SERVICES.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="block rounded-lg px-2 py-1.5 text-slate-300 transition hover:bg-white/5 hover:text-[#f0b44a]"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Official 5 Phone Numbers */}
            <div className="lg:col-span-3">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-white">
                <span className="h-2 w-2 rounded-xs bg-[#df9826]" />
                <span>أرقام التواصل المباشر (967+)</span>
              </h3>
              <div className="space-y-2">
                {PHONE_CONTACTS.map((phone) => (
                  <div
                    key={phone.local}
                    className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                  >
                    <a
                      href={phone.telHref}
                      dir="ltr"
                      className="font-mono text-sm font-bold text-white transition hover:text-[#f0b44a]"
                    >
                      {phone.local}
                    </a>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={phone.telHref}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/10 text-slate-200 transition hover:bg-[#df9826] hover:text-[#0b1430]"
                        aria-label={`اتصال مباشر على ${phone.local}`}
                        title={`اتصال مباشر ${phone.international}`}
                      >
                        <PhoneIcon className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          `السلام عليكم، أتواصل مع مكتب الجهيدي للتخليص الجمركي عبر الرقم ${phone.local} للاستفسار عن خدمات التخليص الجمركي.`,
                          phone.whatsappDigits
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-emerald-600/90 text-white transition hover:bg-emerald-500"
                        aria-label={`مراسلة واتساب على ${phone.local}`}
                        title={`واتساب ${phone.international}`}
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer QR Code Quick Access Band */}
          <div className="mt-10 border-t border-white/10 pt-8">
            <SiteQrCode
              variant="dark"
              size={104}
              title="رمز QR للوصول السريع لموقع الجهيدي للتخليص الجمركي"
              subtitle="امسح الرمز بكاميرا الجوال أو انسخ الرابط الرسمي لمشاركته مباشرة مع التجار والمستوردين"
            />
          </div>

          {/* City Coverage Strip */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-[#f0b44a]">
                  نخدم التجار والمستوردين في:
                </span>
                {SITE_CONFIG.coveredCities.map((city) => (
                  <span
                    key={city}
                    className="rounded border border-white/10 bg-white/5 px-2.5 py-0.5 text-slate-300"
                  >
                    {city}
                  </span>
                ))}
              </div>
              <Link
                href="/sitemap.xml"
                className="font-mono text-[11px] text-slate-400 underline-offset-4 hover:text-[#f0b44a] hover:underline"
              >
                sitemap.xml
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              © {SITE_CONFIG.nameAr} ({SITE_CONFIG.nameEn}) — جميع الحقوق
              محفوظة. {SITE_CONFIG.headquarters} • {SITE_CONFIG.branches}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
