"use client";

import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";
import {
  HOME_METADATA_DESCRIPTION,
  HOME_METADATA_TITLE,
} from "@/lib/seo";
import {
  CheckCircleIcon,
  CopyIcon,
  QrCodeIcon,
  ShareIcon,
} from "./Icons";

export interface SiteQrCodeProps {
  url?: string;
  variant?: "light" | "dark";
  title?: string;
  subtitle?: string;
  size?: number;
}

export function SiteQrCode({
  url,
  variant = "light",
  title = "امسح رمز QR للوصول السريع للموقع",
  subtitle = "شارك رابط مكتب الجهيدي للتخليص الجمركي أو انسخه مباشرة عبر جوالك",
  size = 116,
}: SiteQrCodeProps) {
  const targetUrl = url?.trim() || SITE_URL;
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(targetUrl);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = targetUrl;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleShare() {
    const shareTitle = HOME_METADATA_TITLE;
    const shareText = HOME_METADATA_DESCRIPTION;
    const whatsappFallbackUrl = `https://wa.me/?text=${encodeURIComponent(
      `${shareTitle}\n${shareText}\n${targetUrl}`
    )}`;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: targetUrl,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    window.open(whatsappFallbackUrl, "_blank", "noopener,noreferrer");
  }

  const isDark = variant === "dark";

  return (
    <div
      className={`flex flex-col items-center gap-5 rounded-2xl border p-5 sm:flex-row sm:items-center ${
        isDark
          ? "border-[#df9826]/35 bg-white/5 text-white"
          : "border-[#dfe5f0] bg-white text-[#132048] shadow-xs"
      }`}
    >
      {/* Crisp Scannable QR Emblem */}
      <div className="shrink-0 rounded-2xl border-2 border-[#df9826] bg-white p-2.5 shadow-sm">
        <QRCodeSVG
          value={targetUrl}
          size={size}
          bgColor="#ffffff"
          fgColor="#132048"
          level="M"
          title={`رمز QR لموقع ${SITE_CONFIG.nameAr} - ${targetUrl}`}
        />
      </div>

      {/* Info, URL & Actions */}
      <div className="flex min-w-0 flex-1 flex-col items-center text-center sm:items-start sm:text-right">
        <span
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-extrabold ${
            isDark
              ? "bg-[#df9826]/15 text-[#f0b44a]"
              : "bg-[#fdf3df] text-[#9a5f08]"
          }`}
        >
          <QrCodeIcon className="h-3.5 w-3.5" />
          <span>الرابط الرسمي السريع (QR)</span>
        </span>

        <h4
          className={`mt-2 text-sm font-black sm:text-base ${
            isDark ? "text-white" : "text-[#132048]"
          }`}
        >
          {title}
        </h4>

        <p
          className={`mt-1 text-xs leading-6 ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>

        {/* Visible URL text */}
        <div
          dir="ltr"
          className={`mt-3 w-full max-w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold select-all ${
            isDark
              ? "border-white/15 bg-[#0b1430]/80 text-[#f0b44a]"
              : "border-[#dfe5f0] bg-[#f8fafe] text-[#132048]"
          }`}
          title={targetUrl}
        >
          {targetUrl}
        </div>

        {/* Copy & Share Buttons */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
              copied
                ? "bg-emerald-600 text-white"
                : isDark
                  ? "bg-[#df9826] text-[#0b1430] hover:bg-[#f0b44a]"
                  : "bg-[#132048] text-white hover:bg-[#1c2e63]"
            }`}
          >
            {copied ? (
              <>
                <CheckCircleIcon className="h-3.5 w-3.5" />
                <span>تم نسخ الرابط</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-3.5 w-3.5" />
                <span>نسخ الرابط</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
              isDark
                ? "border-white/20 bg-white/10 text-white hover:border-[#df9826] hover:text-[#f0b44a]"
                : "border-[#cfd7e6] bg-[#f8fafe] text-[#132048] hover:border-[#df9826] hover:bg-[#fdf3df]"
            }`}
          >
            <ShareIcon className="h-3.5 w-3.5" />
            <span>مشاركة</span>
          </button>
        </div>
      </div>
    </div>
  );
}
