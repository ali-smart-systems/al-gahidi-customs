"use client";

import { useState } from "react";
import {
  PHONE_CONTACTS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import {
  CloseIcon,
  FacebookIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

export function FloatingContactWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2.5">
      {open && (
        <div className="w-76 overflow-hidden rounded-2xl border border-[#df9826]/40 bg-[#0b1430] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#132048] px-4 py-3">
            <div>
              <p className="text-xs font-extrabold text-[#f0b44a]">
                {SITE_CONFIG.nameAr}
              </p>
              <p className="text-[11px] text-slate-300">
                اتصال مباشر أو واتساب (967+)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="إغلاق نافذة الأرقام"
              className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[70vh] space-y-2 overflow-y-auto p-3">
            {PHONE_CONTACTS.map((phone) => (
              <div
                key={phone.local}
                className="flex items-center justify-between gap-2 rounded-xl bg-white/5 px-3 py-2"
              >
                <div className="min-w-0">
                  <p dir="ltr" className="font-mono text-xs font-bold text-white">
                    {phone.international}
                  </p>
                  <p className="truncate text-[10px] text-slate-300">
                    {phone.role}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={phone.telHref}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-[#df9826] hover:text-[#0b1430]"
                    aria-label={`اتصال على ${phone.local}`}
                  >
                    <PhoneIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `السلام عليكم، أتواصل مع مكتب الجهيدي للتخليص الجمركي بخصوص خدمة تخليص جمركي.`,
                      phone.whatsappDigits
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
                    aria-label={`واتساب ${phone.local}`}
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}

            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-[#df9826]/30 bg-[#df9826]/10 px-3 py-2 text-xs font-bold text-[#f0b44a] hover:bg-[#df9826] hover:text-[#0b1430]"
            >
              <FacebookIcon className="h-3.5 w-3.5" />
              <span>صفحتنا الرسمية على فيسبوك</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="أرقام التواصل المباشر وواتساب"
        className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#df9826] bg-[#132048] px-4 py-3 text-xs font-extrabold text-white shadow-xl transition hover:scale-[1.02] hover:bg-[#0b1430]"
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white">
          <WhatsAppIcon className="h-4 w-4" />
        </span>
        <span>أرقام التخليص السريع</span>
      </button>
    </div>
  );
}
