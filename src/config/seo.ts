import type { SeoConfig } from "@/src/types";
import { SITE_CONFIG } from "@/src/data/siteContent";

/**
 * Al-Fahad Tourism — SEO & Tracking Configuration.
 *
 * Reuses the tracking identifiers from the previous website.
 * GTM is intended to be the primary Google tracking entry point.
 *
 * Search Console verification and OG image remain unset
 * until their values and assets are confirmed.
 */
export const SEO_CONFIG: SeoConfig = {
  siteName: SITE_CONFIG.brand.nameEn,
  siteNameAr: SITE_CONFIG.brand.nameAr,
  lang: SITE_CONFIG.lang,
  dir: SITE_CONFIG.dir,
  locale: "ar_SA",

  defaultTitle: `${SITE_CONFIG.brand.nameAr} | ${SITE_CONFIG.brand.nameEn}`,

  defaultDescription:
    "الفهد للسياحة — اكتشف وجهات سياحية وباقات سفر متنوعة، وتواصل معنا لتنظيم رحلتك.",

  canonicalUrl: "https://fahad-travel.com",

  faviconPath: SITE_CONFIG.brand.logoPath,

  ogImagePath: null,

  themeColor: "#08345a",

  tracking: {
    gtmContainerId: "GTM-M25DSF9B",
    ga4MeasurementId: "G-KK2LBX1ZWW",
    tiktokPixelId: "D8MJEBBC77U5A3AIABAG",
    searchConsoleVerification: null,
  },
};
