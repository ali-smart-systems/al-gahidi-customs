import {
  PHONE_CONTACTS,
  SITE_CONFIG,
  buildPageWhatsAppUrl,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import {
  FacebookIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";
import { SiteQrCode } from "./SiteQrCode";

export function OfficialNumbersGrid({
  pageTitle,
  compact = false,
}: {
  pageTitle?: string;
  compact?: boolean;
}) {
  return (
    <div className="space-y-4">
      <div
        className={`grid grid-cols-1 gap-3 ${
          compact
            ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
            : "sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {PHONE_CONTACTS.map((phone) => {
          const waHref = pageTitle
            ? buildPageWhatsAppUrl(pageTitle, phone.whatsappDigits)
            : buildWhatsAppUrl(
                `السلام عليكم، أتواصل مع مكتب الجهيدي للتخليص الجمركي عبر الرقم ${phone.local} لطلب خدمة تخليص جمركي.`,
                phone.whatsappDigits
              );

          return (
            <div
              key={phone.local}
              className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                phone.isPrimary
                  ? "border-[#df9826] bg-[#132048] text-white shadow-md"
                  : "border-[#dfe5f0] bg-white text-[#132048] hover:border-[#df9826]/70"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold ${
                      phone.isPrimary ? "text-[#f0b44a]" : "text-[#b8740e]"
                    }`}
                  >
                    {phone.role}
                  </span>
                  {phone.isPrimary && (
                    <span className="rounded bg-[#df9826] px-2 py-0.5 text-[10px] font-black text-[#0b1430]">
                      رئيسي
                    </span>
                  )}
                </div>

                <a
                  href={phone.telHref}
                  dir="ltr"
                  className={`mt-2 block font-mono text-xl font-black tracking-tight tabular-nums ${
                    phone.isPrimary
                      ? "text-white hover:text-[#f0b44a]"
                      : "text-[#132048] hover:text-[#b8740e]"
                  }`}
                >
                  {phone.local}
                </a>
                <p
                  dir="ltr"
                  className={`font-mono text-[11px] ${
                    phone.isPrimary ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {phone.international}
                </p>
                {!compact && (
                  <p
                    className={`mt-1.5 text-xs ${
                      phone.isPrimary ? "text-slate-200" : "text-slate-600"
                    }`}
                  >
                    {phone.label}
                  </p>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={phone.telHref}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition ${
                    phone.isPrimary
                      ? "bg-white/10 text-white hover:bg-white/20"
                      : "bg-[#f1f4fa] text-[#132048] hover:bg-[#132048] hover:text-white"
                  }`}
                >
                  <PhoneIcon className="h-3.5 w-3.5" />
                  <span>اتصال</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-500"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>واتساب</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {!compact && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#132048]/20 bg-gradient-to-l from-[#fdf3df] to-white p-5 text-[#132048] lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#132048] px-2.5 py-1 text-[11px] font-bold text-[#f0b44a]">
                <MapPinIcon className="h-3.5 w-3.5" />
                <span>المقر الرئيسي والفروع والحساب الرسمي</span>
              </span>
              <h4 className="mt-2.5 text-base font-black text-[#132048]">
                {SITE_CONFIG.headquarters} — {SITE_CONFIG.branchesLabel}
              </h4>
              <p className="mt-1 text-xs leading-6 text-slate-600">
                متابعة يومية في جميع المنافذ البرية والموانئ البحرية والمراكز
                الجمركية المعتمدة (ميناء الحديدة، ميناء الصليف، مطار صنعاء
                الدولي، والمراكز والمنافذ البرية) لتخليص جميع البضائع المستوردة
                بمختلف الأنشطة التجارية.
              </p>
            </div>
            <div>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#132048] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#1c2e63]"
              >
                <FacebookIcon className="h-4 w-4 text-[#f0b44a]" />
                <span>زيارة صفحة فيسبوك الرسمية</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SiteQrCode variant="light" size={112} />
          </div>
        </div>
      )}
    </div>
  );
}
