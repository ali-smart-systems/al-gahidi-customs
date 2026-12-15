"use client";

import { useState } from "react";
import Link from "next/link";
import { PORTS_LIST } from "@/lib/ports-data";
import { PHONE_CONTACTS, buildPageWhatsAppUrl } from "@/lib/site-config";
import {
  AnchorIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  MapPinIcon,
  PlaneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from "./Icons";

function PortBadgeIcon({ slug }: { slug: string }) {
  if (slug === "sanaa-airport") {
    return <PlaneIcon className="h-5 w-5" />;
  }
  if (slug === "customs-centers") {
    return <ShieldCheckIcon className="h-5 w-5" />;
  }
  return <AnchorIcon className="h-5 w-5" />;
}

export function PortsInteractiveShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePort = PORTS_LIST[selectedIndex];
  const recommendedPhone =
    PHONE_CONTACTS[activePort.recommendedPhoneIndex] ?? PHONE_CONTACTS[0];

  return (
    <div className="space-y-6">
      {/* Interactive Tabs Bar */}
      <div
        role="tablist"
        aria-label="الموانئ والمنافذ والمطار"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {PORTS_LIST.map((port, idx) => {
          const isActive = idx === selectedIndex;
          return (
            <button
              key={port.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedIndex(idx)}
              className={`group flex flex-col items-start gap-2 rounded-2xl border p-4 text-right transition-all ${
                isActive
                  ? "border-[#df9826] bg-[#132048] text-white shadow-lg ring-2 ring-[#df9826]/30"
                  : "border-[#dfe5f0] bg-white text-[#132048] hover:border-[#132048]/40 hover:shadow-md"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition ${
                    isActive
                      ? "bg-[#df9826] text-[#0b1430]"
                      : "bg-[#f1f4fa] text-[#132048] group-hover:bg-[#132048] group-hover:text-white"
                  }`}
                >
                  <PortBadgeIcon slug={port.slug} />
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                    isActive
                      ? "bg-white/10 text-[#f0b44a]"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {port.code}
                </span>
              </div>
              <div>
                <h3 className="text-base font-extrabold">{port.shortTitle}</h3>
                <p
                  className={`mt-0.5 text-xs ${
                    isActive ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {port.categoryLabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Port Operations Panel */}
      <div
        role="tabpanel"
        className="overflow-hidden rounded-3xl border border-[#dfe5f0] bg-white shadow-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Right Details */}
          <div className="p-6 sm:p-8 lg:col-span-7 lg:border-l lg:border-[#dfe5f0]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#132048] px-2.5 py-1 font-mono text-xs font-bold text-[#f0b44a]">
                {activePort.code}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#fdf3df] px-3 py-1 text-xs font-bold text-[#9a5f08]">
                <MapPinIcon className="h-3.5 w-3.5" />
                {activePort.location}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-black text-[#132048] sm:text-3xl">
              {activePort.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              {activePort.heroSummary}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activePort.keyCapabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-slate-100 bg-[#f8fafe] p-3.5"
                >
                  <h4 className="text-sm font-extrabold text-[#132048]">
                    {cap.title}
                  </h4>
                  <p className="mt-1 text-xs leading-6 text-slate-600">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={activePort.href}
                className="inline-flex items-center gap-2 rounded-xl bg-[#132048] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#1c2e63]"
              >
                <span>تفاصيل التخليص في {activePort.shortTitle}</span>
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <a
                href={buildPageWhatsAppUrl(
                  activePort.pageName,
                  recommendedPhone.whatsappDigits
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#df9826] px-5 py-3 text-sm font-extrabold text-[#0b1430] transition hover:bg-[#c27e12] hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>تواصل واتساب لهذا المنفذ</span>
              </a>
            </div>
          </div>

          {/* Left Cargo & Docs Summary */}
          <div className="flex flex-col justify-between bg-[#0b1430] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#f0b44a]">
                أنواع البضائع والشحنات المخدومة
              </p>
              <ul className="mt-4 space-y-2.5">
                {activePort.cargoTypes.map((cargo) => (
                  <li
                    key={cargo}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#df9826]" />
                    <span>{cargo}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-bold text-[#f0b44a]">
                الخط المختص بمتابعة {activePort.shortTitle}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={recommendedPhone.telHref}
                  dir="ltr"
                  className="font-mono text-lg font-extrabold text-white hover:text-[#f0b44a]"
                >
                  {recommendedPhone.international}
                </a>
                <span className="text-xs text-slate-300">
                  {recommendedPhone.role}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All 4 Port Direct Links Row for Fast Navigation */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PORTS_LIST.map((port) => (
          <Link
            key={port.href}
            href={port.href}
            className="flex items-center justify-between rounded-xl border border-[#dfe5f0] bg-white px-4 py-3 text-xs font-bold text-[#132048] transition hover:border-[#df9826] hover:bg-[#fdf3df]/50 sm:text-sm"
          >
            <span>صفحة {port.shortTitle}</span>
            <ArrowLeftIcon className="h-4 w-4 text-[#b8740e]" />
          </Link>
        ))}
      </div>
    </div>
  );
}
