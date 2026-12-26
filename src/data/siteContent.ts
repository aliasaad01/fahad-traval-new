import type {
  BrandStatementContent,
  FeaturedBenefitsContent,
  HeroContent,
  PackageListingContent,
  SiteConfig,
} from "@/src/types";

/**
 * Official approved Arabic brand name — single centralized source of truth.
 * Reuse this value (or SITE_CONFIG.brand.nameAr) in all UI sections, metadata, and footers.
 */
export const OFFICIAL_BRAND_NAME_AR = "الفهد للسياحة" as const;

/**
 * Centralized site-level configuration for Al-Fahad Tourism (الفهد للسياحة).
 * Contact WhatsApp values stay null until verified locally by the project owner.
 * Do not add invented claims, phone numbers, addresses, or social URLs.
 */
export const SITE_CONFIG: SiteConfig = {
  brand: {
    nameEn: "Al-Fahad Tourism",
    nameAr: OFFICIAL_BRAND_NAME_AR,
    logoPath: "/assets/aistudio/favicon_15bf2e85.png",
    logoAltAr: `شعار ${OFFICIAL_BRAND_NAME_AR}`,
  },
  lang: "ar",
  dir: "rtl",
  digitSystem: "western",
  currency: {
    code: "SAR",
    symbolAr: "ر.س",
    locale: "en-US",
  },
  contact: {
    whatsappNumber: "966543737559",
    whatsappBaseUrl: null,
  },
};

/**
 * Footer-ready brand configuration reusing the centralized official brand identity.
 */
export const FOOTER_BRAND_CONFIG = {
  nameAr: SITE_CONFIG.brand.nameAr,
  nameEn: SITE_CONFIG.brand.nameEn,
  logoPath: SITE_CONFIG.brand.logoPath,
  logoAltAr: SITE_CONFIG.brand.logoAltAr,
  rightsLabelAr: `جميع الحقوق محفوظة — ${SITE_CONFIG.brand.nameAr}`,
} as const;

/**
 * Stable homepage section IDs used by navigation anchors across implementation stages.
 */
export const SECTION_IDS = {
  hero: "hero",
  benefits: "benefits",
  destinations: "destinations",
  packages: "packages",
  statement: "brand-statement",
  services: "services",
  about: "about",
  contact: "contact",
  worldGlobe: "world-globe",
} as const;

export const HEADER_COPY = {
  navAriaLabel: "وجهات السفر",
  mobileMenuOpenLabel: "فتح قائمة الوجهات",
  mobileMenuCloseLabel: "إغلاق قائمة الوجهات",
  mobileMenuAriaLabel: "قائمة الوجهات للهاتف",
  whatsappCtaLabel: "تواصل واتساب",
  whatsappPendingMessage:
    "رقم واتساب قيد التأكيد الرسمي حالياً وسيتم تفعيله فور اعتماده.",
  whatsappPendingDismissLabel: "إغلاق التنبيه",
} as const;

export const FLOATING_WHATSAPP_COPY = {
  ariaLabel: "تواصل معنا عبر واتساب",
  promptLabel: "اضغط وتواصل - واتساب الحجوزات",
  pendingMessage:
    "رقم واتساب قيد التأكيد الرسمي حالياً وسيتم تفعيله فور اعتماده.",
  dismissLabel: "إغلاق التنبيه",
} as const;

export const HERO_CONTENT: HeroContent = {
  headlineLine1Ar: "رحلات الأحلام",
  headlineLine2Ar: `مع ${SITE_CONFIG.brand.nameAr}`,
  descriptionAr: "نرتّب لك وجهات مختارة وتفاصيل سفر واضحة بهدوء",
  primaryCta: {
    labelAr: "استكشف الوجهات",
    href: `#${SECTION_IDS.packages}`,
  },
  secondaryCta: {
    labelAr: "تصفّح العروض",
    href: `#${SECTION_IDS.packages}`,
  },
};

/**
 * Featured benefits / promotional section directly after the Hero.
 * IMPORTANT: All statements remain `isConfirmed: false` pending owner approval
 * of contractual inclusions per destination and package.
 */
export const FEATURED_BENEFITS_CONTENT: FeaturedBenefitsContent = {
  headingPrefixAr: "مزايا باقات",
  headingHighlightAr: SITE_CONFIG.brand.nameAr,

  items: [
    {
      id: "all-in-one-package",
      highlightAr: "رحلة متكاملة",
      suffixAr: "بتفاصيل مرتبة من البداية",
      isConfirmed: false,
      reviewNote:
        "Confirm exact scope of bundled services across all published packages.",
    },
    {
      id: "airport-transfers",
      prefixAr: "تنقّلاتك تبدأ براحة مع",
      highlightAr: "خدمة التوصيل للمطار",
      isConfirmed: false,
      reviewNote:
        "Confirm airport pickup/drop-off coverage for every approved destination.",
    },
    {
      id: "hotel-bookings",
      highlightAr: "إقامات مختارة",
      suffixAr: "لتستمتع بوقت أجمل",
      isConfirmed: false,
      reviewNote:
        "Confirm standard hotel tiers, board basis (e.g. breakfast), and exceptions.",
    },
    {
      id: "private-cars",
      highlightAr: "تنقّل بسيارات خاصة",
      suffixAr: "لمزيد من الراحة والخصوصية",
      isConfirmed: false,
      reviewNote:
        "Confirm private car/driver availability across all destinations and tours.",
    },
    {
      id: "taxes-clarity",
      prefixAr: "تفاصيل واضحة حول السعر و",
      highlightAr: "الرسوم والضرائب",
      suffixAr: "بحسب تفاصيل كل باقة",
      isConfirmed: false,
      reviewNote:
        'Confirm whether all taxes and fees are universally included before stating "السعر شامل كافة الضرائب".',
    },
  ],

  promoLine1Ar: "فنادق أنيقة، وتجارب ممتعة،",
  promoLine2PrefixAr: "وعروض مختارة",
  promoLine2HighlightAr: "لفترة محدودة",
  promoNoteAr: "تُحدَّث البرامج المختارة موسمياً لتناسب وجهتك وتوقيت سفرك.",
  scopeNoteAr:
    "تختلف المشمولات وتفاصيل الإقامة والمواصلات والضرائب بحسب البرنامج والوجهة المختارة، وتُؤكَّد رسمياً عند اعتماد العرض.",
};

/**
 * Centralized copy for the Package Listing section (search, country filters, cards, empty & dev preview states).
 */
export const PACKAGE_LISTING_CONTENT: PackageListingContent = {
  headingPrefixAr: "باقات وعروض",
  headingHighlightAr: SITE_CONFIG.brand.nameAr,
  subtitleAr:
    "ابحث باسم البرنامج أو الوجهة أو المسار لتصل إلى العرض المناسب لك بسهولة.",
  searchLabelAr: "البحث في الباقات",
  searchPlaceholderAr: "ابحث باسم العرض أو الوجهة أو المسار...",
  searchClearLabelAr: "مسح نص البحث",
  countryFilterAriaLabelAr: "تصفية العروض حسب الوجهة",
  allCountriesLabelAr: "كل الوجهات",
  resetFiltersLabelAr: "إعادة ضبط البحث",
  resultsCountPrefixAr: "النتائج:",
  detailsCtaLabelAr: "التفاصيل",
  whatsappCtaLabelAr: "واتساب",
  whatsappPendingLabelAr: "رقم واتساب قيد التأكيد الرسمي",
  whatsappPrefillPrefixAr: "السلام عليكم، أرغب بالاستفسار عن:",
  destinationInquiryBodyAr:
    "تواصل معنا للاستفسار عن البرامج المتاحة لهذه الوجهة.",
  destinationInquiryPrefillPrefixAr:
    "السلام عليكم، أرغب بالاستفسار عن رحلات إلى:",
  emptyPublishedTitleAr: "تُجهَّز العروض المعتمدة حالياً",
  emptyPublishedBodyAr:
    "يمكنك تصفّح الوجهات المعتمدة أعلاه أو التواصل معنا عبر واتساب للاستفسار عن البرامج المتاحة.",
  emptyFilteredTitleAr: "لا توجد عروض مطابقة لبحثك",
  emptyFilteredBodyAr: "جرّب البحث بكلمة أخرى أو اختر وجهة مختلفة.",
};

/**
 * Centralized Arabic UI copy for the Package Details Modal and Gallery.
 */
export const PACKAGE_MODAL_COPY = {
  closeLabelAr: "إغلاق تفاصيل العرض",
  galleryAriaLabelAr: "معرض صور العرض",
  prevImageLabelAr: "الصورة السابقة",
  nextImageLabelAr: "الصورة التالية",
  thumbnailLabelPrefixAr: "عرض الصورة رقم",
  durationLabelAr: "مدة الرحلة",
  travelersLabelAr: "عدد المسافرين",
  destinationLabelAr: "الوجهة",
  stopsLabelAr: "عدد المحطات",
  descriptionHeadingAr: "نبذة عن العرض",
  itineraryHeadingAr: "مسار الرحلة",
  hotelsHeadingAr: "الإقامة والفنادق",
  includedHeadingAr: "الخدمات المشمولة",
  priceLabelAr: "السعر الإجمالي",
  whatsappCtaLabelAr: "تواصل عبر واتساب لطلب هذا العرض",
} as const;

/**
 * Centralized copy for the Animated Editorial Brand Statement section.
 * Preserve exact wording of all three approved Arabic phrases.
 */
export const BRAND_STATEMENT_CONTENT: BrandStatementContent = {
  ariaLabelAr: `قيم ${SITE_CONFIG.brand.nameAr}`,
  phrases: ["خدمة شاملة", "سيارات فخمة", "فنادق مميزة"],
} as const;

/**
 * Centralized Arabic copy for the World Globe visual section.
 * Original copy written for Al-Fahad Tourism — not reproduced from any reference text.
 */
export const WORLD_GLOBE_CONTENT = {
  /** Accessible label for the decorative globe illustration */
  ariaLabelAr: "استكشاف الوجهات العالمية مع الفهد للسياحة",
  /** Main headline displayed prominently in white over the deep green background */
  headlineAr: "وجهات العالم أقرب مع الفهد للسياحة",
  /** Supporting line below the headline */
  supportingLineAr: "رحلتك تبدأ من اختيار الوجهة، ونحن نهتم بتفاصيلها",
  /** Secondary line below the supporting line */
  secondaryLineAr: "من تذاكر الطيران إلى الإقامة والتنقلات",
} as const;
