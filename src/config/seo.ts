import type { SeoConfig } from "@/src/types";
import { SITE_CONFIG } from "@/src/data/siteContent";

/**
 * Centralized SEO & metadata configuration for Al-Fahad Tourism (الفهد للسياحة).
 * Production domain, canonical URL, GTM, GA4, Search Console, and TikTok IDs
 * remain unset until verified by the site owner (see PROJECT_SPECIFICATION.md §10).
 */
export const SEO_CONFIG: SeoConfig = {
  siteName: SITE_CONFIG.brand.nameEn,
  siteNameAr: SITE_CONFIG.brand.nameAr,
  lang: SITE_CONFIG.lang,
  dir: SITE_CONFIG.dir,
  locale: "ar_SA",
  defaultTitle: `${SITE_CONFIG.brand.nameAr} | ${SITE_CONFIG.brand.nameEn}`,
  defaultDescription: `موقع ${SITE_CONFIG.brand.nameAr} للسفر والسياحة — واجهة عربية باتجاه RTL.`,
  canonicalUrl: null,
  faviconPath: SITE_CONFIG.brand.logoPath,
  ogImagePath: null,
  themeColor: "#0a0a0a",
  tracking: {
    gtmContainerId: null,
    ga4MeasurementId: null,
    tiktokPixelId: null,
    searchConsoleVerification: null,
  },
};
