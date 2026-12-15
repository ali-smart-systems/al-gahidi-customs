"use client";

import { useState } from "react";
import type { PageFaqItem } from "@/lib/ports-data";
import { ChevronDownIcon } from "./Icons";

export function FaqAccordion({ items }: { items: PageFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition ${
              isOpen
                ? "border-[#df9826] bg-white shadow-sm"
                : "border-[#dfe5f0] bg-white/90 hover:border-[#132048]/30"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right"
            >
              <span className="text-sm font-extrabold text-[#132048] sm:text-base">
                {item.question}
              </span>
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
                  isOpen
                    ? "bg-[#132048] text-[#f0b44a]"
                    : "bg-[#f1f4fa] text-[#132048]"
                }`}
              >
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-7 text-slate-600">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
