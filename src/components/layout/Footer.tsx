import { MessageCircle } from "lucide-react";
import {
  FOOTER_BRAND_CONFIG,
  SECTION_IDS,
  SITE_CONFIG,
} from "@/src/data/siteContent";

const FOOTER_LINKS = [
  { label: "الرئيسية", href: "#hero" },
  { label: "الباقات", href: `#${SECTION_IDS.packages}` },
  { label: "مميزاتنا", href: `#${SECTION_IDS.benefits}` },
  { label: "آراء العملاء", href: "#customer-reviews" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`;

  return (
    <footer dir="rtl" className="w-full bg-[#123f35] text-white">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo and brand */}
          <a
            href="#hero"
            className="flex items-center gap-3"
            aria-label="العودة إلى الرئيسية"
          >
            <img
              src={FOOTER_BRAND_CONFIG.logoPath}
              alt={FOOTER_BRAND_CONFIG.logoAltAr}
              width={40}
              height={40}
              loading="lazy"
              className="h-10 w-10 rounded-lg object-contain p-1"
            />

            <div>
              <p className="font-display text-base font-bold">
                {FOOTER_BRAND_CONFIG.nameAr}
              </p>
              <p dir="ltr" className="mt-0.5 text-[10px] text-white/60">
                {FOOTER_BRAND_CONFIG.nameEn}
              </p>
            </div>
          </a>

          {/* Navigation */}
          <nav aria-label="روابط الفوتر">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-white/75 transition-colors hover:text-amber-300 sm:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold transition-colors hover:border-amber-300 hover:bg-white/10 hover:text-amber-300 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            تواصل معنا
          </a>
        </div>

        {/* Copyright - Last element */}
        <div className="mt-6 border-t border-white/15 pt-4 text-center">
          <p className="text-[11px] text-white/55 sm:text-xs">
            © {currentYear} {FOOTER_BRAND_CONFIG.rightsLabelAr}
          </p>
        </div>
      </div>
    </footer>
  );
}
