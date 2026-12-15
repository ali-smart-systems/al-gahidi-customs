"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LOGO_IMAGE,
  NAV_PORTS,
  NAV_SERVICES,
  PHONE_CONTACTS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import {
  ChevronDownIcon,
  CloseIcon,
  FacebookIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"ports" | "services" | null>(null);

  const primaryWhatsAppHref = buildWhatsAppUrl(
    "السلام عليكم، أتواصل مع مكتب الجهيدي للتخليص الجمركي لطلب خدمة تخليص جمركي."
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#dfe5f0] bg-white/95 backdrop-blur-md shadow-xs">
      {/* Top Operations & Hotline Strip */}
      <div className="bg-[#0b1430] text-slate-200 border-b border-[#df9826]/30">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#f0b44a]">
              <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
              <span>المقر الرئيسي: {SITE_CONFIG.headquarters}</span>
            </span>
            <span className="hidden text-slate-500 md:inline">|</span>
            <span className="hidden text-slate-300 md:inline">
              الفروع: {SITE_CONFIG.branches}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div className="hidden items-center gap-2 xl:flex">
              {PHONE_CONTACTS.slice(0, 3).map((phone) => (
                <a
                  key={phone.local}
                  href={phone.telHref}
                  dir="ltr"
                  className="inline-flex items-center gap-1 rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] font-semibold text-white transition hover:bg-[#df9826] hover:text-[#0b1430]"
                >
                  <PhoneIcon className="h-3 w-3" />
                  {phone.local}
                </a>
              ))}
            </div>
            <a
              href={PHONE_CONTACTS[0].telHref}
              dir="ltr"
              className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#f0b44a] hover:text-white xl:hidden"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {PHONE_CONTACTS[0].international}
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-200 transition hover:text-[#f0b44a]"
              aria-label="صفحة الجهيدي للتخليص الجمركي على فيسبوك"
            >
              <FacebookIcon className="h-3.5 w-3.5 text-[#f0b44a]" />
              <span className="hidden sm:inline">فيسبوك الرسمي</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity with Official Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => {
            setMobileOpen(false);
            setOpenMenu(null);
          }}
        >
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#df9826] bg-white shadow-sm ring-2 ring-[#132048]/10 transition group-hover:ring-[#df9826]/40">
            <Image
              src={LOGO_IMAGE.src}
              alt={LOGO_IMAGE.alt}
              width={LOGO_IMAGE.width}
              height={LOGO_IMAGE.height}
              sizes="56px"
              preload
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold leading-tight text-[#132048] sm:text-lg">
              {SITE_CONFIG.nameAr}
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-tight text-[#b8740e]">
              {SITE_CONFIG.nameEn}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-1 lg:flex"
          onMouseLeave={() => setOpenMenu(null)}
        >
          <Link
            href="/"
            className={`rounded-lg px-3.5 py-2 text-sm font-bold transition ${
              pathname === "/"
                ? "bg-[#132048] text-white"
                : "text-[#132048] hover:bg-[#f1f4fa]"
            }`}
          >
            الرئيسية
          </Link>

          {/* Ports Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("ports")}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "ports" ? null : "ports")
              }
              aria-expanded={openMenu === "ports"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-bold transition ${
                pathname.startsWith("/ports")
                  ? "bg-[#132048] text-white"
                  : "text-[#132048] hover:bg-[#f1f4fa]"
              }`}
            >
              <span>الموانئ والمنافذ</span>
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform ${
                  openMenu === "ports" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "ports" && (
              <div className="absolute right-0 top-full pt-2 w-72">
                <div className="overflow-hidden rounded-xl border border-[#dfe5f0] bg-white p-2 shadow-xl">
                  <div className="border-b border-slate-100 px-3 py-2 text-[11px] font-bold text-slate-500">
                    الموانئ والمطار والمراكز الجمركية المعتمدة
                  </div>
                  <div className="mt-1 flex flex-col gap-1">
                    {NAV_PORTS.map((port) => {
                      const active = pathname === port.href;
                      return (
                        <Link
                          key={port.href}
                          href={port.href}
                          onClick={() => setOpenMenu(null)}
                          className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                            active
                              ? "bg-[#fdf3df] text-[#132048]"
                              : "text-slate-700 hover:bg-slate-50 hover:text-[#132048]"
                          }`}
                        >
                          <span>{port.title}</span>
                          <span className="rounded bg-[#132048]/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#132048]">
                            {port.code}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("services")}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "services" ? null : "services")
              }
              aria-expanded={openMenu === "services"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-bold transition ${
                pathname.startsWith("/services")
                  ? "bg-[#132048] text-white"
                  : "text-[#132048] hover:bg-[#f1f4fa]"
              }`}
            >
              <span>الخدمات الجمركية</span>
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform ${
                  openMenu === "services" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "services" && (
              <div className="absolute right-0 top-full pt-2 w-80">
                <div className="overflow-hidden rounded-xl border border-[#dfe5f0] bg-white p-2 shadow-xl">
                  <div className="border-b border-slate-100 px-3 py-2 text-[11px] font-bold text-slate-500">
                    خدمات التخليص الجمركي واللوجستيات المتكاملة
                  </div>
                  <div className="mt-1 flex flex-col gap-1">
                    {NAV_SERVICES.map((service) => {
                      const active = pathname === service.href;
                      return (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={() => setOpenMenu(null)}
                          className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                            active
                              ? "bg-[#fdf3df] text-[#132048]"
                              : "text-slate-700 hover:bg-slate-50 hover:text-[#132048]"
                          }`}
                        >
                          <span>{service.title}</span>
                          <span className="shrink-0 rounded bg-[#df9826]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#b8740e]">
                            {service.code}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#quick-request"
            className="rounded-lg px-3.5 py-2 text-sm font-bold text-[#132048] transition hover:bg-[#f1f4fa]"
          >
            طلب تخليص سريع
          </Link>

          <Link
            href="/#contact-directory"
            className="rounded-lg px-3.5 py-2 text-sm font-bold text-[#132048] transition hover:bg-[#f1f4fa]"
          >
            الأرقام والتواصل
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={SITE_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dfe5f0] bg-white text-[#132048] transition hover:border-[#132048] hover:bg-[#132048] hover:text-white"
            aria-label="صفحة فيسبوك الجهيدي للتخليص الجمركي"
            title="صفحة فيسبوك الرسمية"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>

          <a
            href={primaryWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#df9826] px-4 py-2.5 text-sm font-extrabold text-[#0b1430] shadow-sm transition hover:bg-[#c27e12] hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>تخليص فوري عبر واتساب</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={primaryWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#df9826] px-3 py-2 text-xs font-extrabold text-[#0b1430]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>واتساب</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dfe5f0] bg-white text-[#132048]"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#dfe5f0] bg-white lg:hidden">
          <div className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
            <div className="flex flex-col gap-1.5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#132048] px-3.5 py-2.5 text-sm font-bold text-white"
              >
                الصفحة الرئيسية
              </Link>
              <Link
                href="/#quick-request"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#fdf3df] px-3.5 py-2.5 text-sm font-bold text-[#132048]"
              >
                نموذج وحاسبة طلب التخليص السريع
              </Link>
            </div>

            <div>
              <p className="mb-2 text-xs font-extrabold text-[#b8740e]">
                الموانئ والمنافذ والمطار
              </p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {NAV_PORTS.map((port) => (
                  <Link
                    key={port.href}
                    href={port.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-[#132048]"
                  >
                    <span>{port.title}</span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {port.code}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-extrabold text-[#b8740e]">
                الخدمات الجمركية واللوجستية
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {NAV_SERVICES.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-[#132048]"
                  >
                    <span>{service.title}</span>
                    <span className="font-mono text-[10px] text-[#b8740e]">
                      {service.code}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#0b1430] p-4 text-white">
              <p className="mb-2.5 text-xs font-bold text-[#f0b44a]">
                أرقام التواصل والمراسلة المباشرة (967+)
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PHONE_CONTACTS.map((phone) => (
                  <a
                    key={phone.local}
                    href={phone.telHref}
                    dir="ltr"
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-2 font-mono text-xs font-bold text-white"
                  >
                    <PhoneIcon className="h-3.5 w-3.5 text-[#f0b44a]" />
                    {phone.local}
                  </a>
                ))}
              </div>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-[#df9826]/40 bg-[#df9826]/15 px-3 py-2 text-xs font-bold text-[#f0b44a]"
              >
                <FacebookIcon className="h-4 w-4" />
                <span>زيارة صفحة فيسبوك الرسمية</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
