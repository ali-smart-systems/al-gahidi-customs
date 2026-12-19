"use client";

import { useState } from "react";
import {
  PHONE_CONTACTS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import {
  CalculatorIcon,
  CheckCircleIcon,
  DocumentCheckIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

const PORT_OPTIONS = [
  "ميناء الحديدة",
  "ميناء الصليف",
  "مطار صنعاء الدولي",
  "المراكز والمنافذ الجمركية والبرية المعتمدة",
  "منافذ برية وموانئ بحرية معتمدة أخرى في اليمن",
] as const;

const SERVICE_OPTIONS = [
  "تخليص الحاويات",
  "البيانات الجمركية والتصاريح والإعفاءات وشهادات المنشأ",
  "استشارات الرسوم والتعرفة الجمركية",
  "الاستيراد والتصدير والترانزيت والنقل اللوجستي",
] as const;

const CARGO_OPTIONS = [
  "جميع البضائع / نشاط تجاري متنوع",
  "حاويات وبضائع عامة (20 قدم / 40 قدم / LCL)",
  "المواد الغذائية والاستهلاكية والمبردة",
  "الأجهزة والمعدات والإلكترونيات والطاقة",
  "السيارات والآليات وقطع الغيار",
  "المنسوجات والملابس الجاهزة والأقمشة",
  "المواد الكيماوية ومدخلات المصانع المرخصة",
  "الأدوية والمستلزمات الطبية ومستلزمات طب الأسنان",
  "مواد البناء والحديد والخشب والمصنعات",
  "بضاعة صب / سائبة (حبوب، سكر، أسمنت...)",
  "شحن جوي / طرود تجارية وشخصية",
] as const;

function getRequiredDocs(
  port: string,
  service: string,
  cargoType: string
): string[] {
  const baseDocs = [
    "الفاتورة التجارية (Commercial Invoice) أو الفاتورة المبدئية",
    "قائمة التعبئة التفصيلية (Packing List)",
    "شهادة المنشأ الأصلية (Certificate of Origin)",
  ];

  if (cargoType.includes("الأدوية") || cargoType.includes("الأسنان")) {
    return [
      port === "مطار صنعاء الدولي"
        ? "بوليصة الشحن الجوي (AWB) وإشعار الوصول"
        : "بوليصة الشحن البحري (B/L) وبيان سلسلة التبريد إن لزم",
      ...baseDocs,
      "تصريح الهيئة العليا للأدوية والمستلزمات الطبية وشهادة التحليل (COA)",
      "تفويض رسمي لمكتب الجهيدي للتخليص الجمركي",
    ];
  }

  if (cargoType.includes("مواد البناء") || cargoType.includes("الحديد")) {
    return [
      "بوليصة الشحن البحري (B/L) أو مستندات الشحن وبيان الأوزان",
      ...baseDocs,
      "شهادة المطابقة والمواصفات والمقاييس للأصناف الإنشائية والحديد والأخشاب والمصنعات",
      "السجل التجاري وتفويض رسمي لمكتب الجهيدي للتخليص الجمركي",
    ];
  }

  if (cargoType.includes("السيارات") || cargoType.includes("قطع الغيار")) {
    return [
      "بوليصة الشحن ووثائق الملكية أو شهادة التصدير ورقم الهيكل (VIN) للمركبات",
      ...baseDocs,
      "بطاقة أو بيان المواصفات الفنية والسجل التجاري / الهوية",
      "تفويض رسمي لمكتب الجهيدي للتخليص الجمركي",
    ];
  }

  if (cargoType.includes("الكيماوية")) {
    return [
      "بوليصة الشحن ومستندات النقل المعتمدة",
      ...baseDocs,
      "نشرة بيانات السلامة (MSDS) وشهادة التحليل والتصريح الفني المختص",
      "السجل التجاري وتفويض رسمي لمكتب الجهيدي للتخليص الجمركي",
    ];
  }

  if (cargoType.includes("الغذائية")) {
    return [
      "بوليصة الشحن البحري أو البري وبيان الصلاحية والتبريد",
      ...baseDocs,
      "الشهادة الصحية وشهادة المطابقة للمواصفات والمقاييس",
      "تفويض رسمي لمكتب الجهيدي للتخليص الجمركي",
    ];
  }

  if (port === "مطار صنعاء الدولي") {
    return [
      "بوليصة الشحن الجوي (Air Waybill - AWB) وإشعار الوصول",
      ...baseDocs,
      "تصريح الجهات المختصة للأصناف المقيدة إن وجدت",
    ];
  }

  if (port === "ميناء الصليف") {
    return [
      "بوليصة الشحن البحري ومانيفست البضاعة السائبة",
      ...baseDocs,
      "شهادة الصحة النباتية أو الغذائية وتقرير المواصفات والوزن",
    ];
  }

  if (service.includes("التعرفة")) {
    return [
      "الفاتورة المبدئية (Proforma Invoice) بالأصناف والقيم",
      "الوصف الفني أو الكتالوج لتحديد بند النظام المنسق (HS Code)",
      "بلد المنشأ وطريقة الشحن والمنفذ المقصود",
    ];
  }

  if (port.includes("المنافذ") || port.includes("المراكز")) {
    return [
      "الفواتير التجارية ووثائق الشحن البري أو البحري أو ملكية المركبة/المعدة",
      "البيانات الجمركية المرجعية وشهادة المنشأ إن وجدت",
      "السجل التجاري أو الهوية وتفويض التخليص لمكتب الجهيدي",
    ];
  }

  return [
    "بوليصة الشحن البحري (Bill of Lading) أو البري أو Telex Release",
    ...baseDocs,
    "السجل التجاري وتفويض رسمي لمكتب الجهيدي للتخليص الجمركي",
  ];
}

export function QuickClearanceBuilder() {
  const [port, setPort] = useState<string>(PORT_OPTIONS[0]);
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [cargoType, setCargoType] = useState<string>(CARGO_OPTIONS[0]);
  const [destinationCity, setDestinationCity] = useState<string>("الحديدة");
  const [clientName, setClientName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [selectedPhoneIdx, setSelectedPhoneIdx] = useState<number>(0);

  const selectedPhone =
    PHONE_CONTACTS[selectedPhoneIdx] ?? PHONE_CONTACTS[0];
  const requiredDocs = getRequiredDocs(port, service, cargoType);

  const formattedMessage = [
    "السلام عليكم ورحمة الله،",
    "طلب خدمة تخليص جمركي سريع عبر موقع الجهيدي للتخليص الجمركي:",
    `• المنفذ / الميناء: ${port}`,
    `• الخدمة المطلوبة: ${service}`,
    `• نوع الشحنة: ${cargoType}`,
    `• مدينة التسليم: ${destinationCity}`,
    clientName.trim() ? `• الاسم / الشركة: ${clientName.trim()}` : null,
    notes.trim() ? `• تفاصيل إضافية: ${notes.trim()}` : null,
    "أرجو التواصل لتقدير الإجراءات والرسوم الجمركية والبدء في المعاملة.",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsAppUrl(
    formattedMessage,
    selectedPhone.whatsappDigits
  );

  return (
    <div className="overflow-hidden rounded-3xl border border-[#dfe5f0] bg-white shadow-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Form Inputs Column */}
        <div className="p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#132048] text-[#f0b44a]">
              <CalculatorIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-xl font-black text-[#132048]">
                مُعدّ طلب التخليص الجمركي السريع
              </h3>
              <p className="text-xs text-slate-500">
                اختر تفاصيل شحنتك لتجهيز قائمة المستندات وإرسال الطلب مباشرة عبر
                واتساب
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="clearance-port"
                className="mb-1.5 block text-xs font-extrabold text-[#132048]"
              >
                الميناء / المنفذ الجمركي
              </label>
              <select
                id="clearance-port"
                value={port}
                onChange={(e) => setPort(e.target.value)}
                className="w-full rounded-xl border border-[#cfd7e6] bg-[#f8fafe] px-3.5 py-2.5 text-sm font-semibold text-[#132048] focus:border-[#df9826] focus:bg-white focus:outline-none"
              >
                {PORT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="clearance-service"
                className="mb-1.5 block text-xs font-extrabold text-[#132048]"
              >
                نوع الخدمة الجمركية
              </label>
              <select
                id="clearance-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-[#cfd7e6] bg-[#f8fafe] px-3.5 py-2.5 text-sm font-semibold text-[#132048] focus:border-[#df9826] focus:bg-white focus:outline-none"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="clearance-cargo"
                className="mb-1.5 block text-xs font-extrabold text-[#132048]"
              >
                طبيعة الشحنة / الحاوية
              </label>
              <select
                id="clearance-cargo"
                value={cargoType}
                onChange={(e) => setCargoType(e.target.value)}
                className="w-full rounded-xl border border-[#cfd7e6] bg-[#f8fafe] px-3.5 py-2.5 text-sm font-semibold text-[#132048] focus:border-[#df9826] focus:bg-white focus:outline-none"
              >
                {CARGO_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="clearance-city"
                className="mb-1.5 block text-xs font-extrabold text-[#132048]"
              >
                مدينة التسليم المستهدفة
              </label>
              <select
                id="clearance-city"
                value={destinationCity}
                onChange={(e) => setDestinationCity(e.target.value)}
                className="w-full rounded-xl border border-[#cfd7e6] bg-[#f8fafe] px-3.5 py-2.5 text-sm font-semibold text-[#132048] focus:border-[#df9826] focus:bg-white focus:outline-none"
              >
                {SITE_CONFIG.coveredCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="clearance-client"
                className="mb-1.5 block text-xs font-extrabold text-[#132048]"
              >
                الاسم أو اسم الشركة (اختياري)
              </label>
              <input
                id="clearance-client"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="مثال: شركة التوريدات التجارية"
                className="w-full rounded-xl border border-[#cfd7e6] bg-[#f8fafe] px-3.5 py-2.5 text-sm text-[#132048] placeholder:text-slate-400 focus:border-[#df9826] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="clearance-phone"
                className="mb-1.5 block text-xs font-extrabold text-[#132048]"
              >
                اختر رقم المكتب للمراسلة
              </label>
              <select
                id="clearance-phone"
                value={selectedPhoneIdx}
                onChange={(e) => setSelectedPhoneIdx(Number(e.target.value))}
                className="w-full rounded-xl border border-[#cfd7e6] bg-[#f8fafe] px-3.5 py-2.5 text-sm font-semibold text-[#132048] focus:border-[#df9826] focus:bg-white focus:outline-none"
              >
                {PHONE_CONTACTS.map((phone, idx) => (
                  <option key={phone.local} value={idx}>
                    {phone.local} — {phone.role}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="clearance-notes"
                className="mb-1.5 block text-xs font-extrabold text-[#132048]"
              >
                وصف مختصر للبضاعة أو عدد الحاويات (اختياري)
              </label>
              <textarea
                id="clearance-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="مثال: حاويتين 40 قدم مواد غذائية — موعد الوصول المتوقع الأسبوع القادم"
                className="w-full rounded-xl border border-[#cfd7e6] bg-[#f8fafe] px-3.5 py-2.5 text-sm text-[#132048] placeholder:text-slate-400 focus:border-[#df9826] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Live Output & Checklist Column */}
        <div className="flex flex-col justify-between bg-[#0b1430] p-6 text-white sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#f0b44a]">
                <DocumentCheckIcon className="h-5 w-5" />
                <span>المستندات المطلوبة لشحنتك</span>
              </span>
              <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                READY
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {requiredDocs.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2.5 text-xs leading-6 text-slate-200 sm:text-sm"
                >
                  <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-[#df9826]" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs text-slate-300">
              <p className="font-bold text-white">ملخص توجيه الطلب:</p>
              <p className="mt-1 leading-6">
                المنفذ: <strong className="text-[#f0b44a]">{port}</strong> •
                الوجهة:{" "}
                <strong className="text-[#f0b44a]">{destinationCity}</strong> •
                الخط:{" "}
                <strong dir="ltr" className="font-mono text-white">
                  {selectedPhone.international}
                </strong>
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#df9826] px-5 py-3.5 text-sm font-black text-[#0b1430] shadow-md transition hover:bg-[#f0b44a]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>إرسال طلب التخليص عبر واتساب الآن</span>
            </a>
            <a
              href={selectedPhone.telHref}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
            >
              <PhoneIcon className="h-4 w-4 text-[#f0b44a]" />
              <span>اتصال مباشر على </span>
              <span dir="ltr" className="font-mono">
                {selectedPhone.local}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
