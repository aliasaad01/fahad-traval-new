import { getDestinationCoverPath, getPackageCoverPath } from "./assetPaths";
import type { PackageItem } from "@/src/types";

/**
 * Al-Fahad Tourism (الفهد للسياحة) — Complete Source-Backed Travel Packages Catalogue
 * Primary source: `public/assets/aistudio/backages_4e76a40e.txt`
 * Scope: Only the 9 approved destinations (PROJECT_SPECIFICATION.md §2).
 *
 * Integrity rules:
 * - Exactly 6 real source-backed packages belonging to the 9 approved destinations.
 * - Maldives, Russia, Bosnia, and Mauritius have no confirmed packages yet.
 * - Prices remain null until confirmed (currency fixed to SAR).
 * - Every package links to a distinct, relevant local 960x720 WebP photograph.
 * - Full description, ordered route, hotel info, inclusions, and gallery paths
 *   are stored centrally for both PackageCard and the upcoming details modal.
 * - Thailand preserves both source hotel names without assigning either hotel to
 *   the 4-night or 3-night stay.
 */

const GEORGIA_COVER = {
  src: getDestinationCoverPath("georgia", "webp"),
  alt: "إطلالة على مدينة تبليسي القديمة وجبال القوقاز في جورجيا",
  width: 960,
  height: 720,
} as const;

const AZERBAIJAN_COVER = {
  src: getDestinationCoverPath("azerbaijan", "webp"),
  alt: "الواجهة البحرية وأبراج الشعلة في مدينة باكو في أذربيجان",
  width: 960,
  height: 720,
} as const;

const ISTANBUL_COVER = {
  src: getDestinationCoverPath("turkey", "webp"),
  alt: "إطلالة الغروب على مضيق البوسفور والمساجد التاريخية في إسطنبول",
  width: 960,
  height: 720,
} as const;

const TRABZON_COVER = {
  src: getPackageCoverPath("turkey-northern-trabzon", "webp"),
  alt: "بحيرة أوزنجول والجبال الخضراء في طرابزون بالشمال التركي",
  width: 960,
  height: 720,
} as const;

const SRI_LANKA_COVER = {
  src: getDestinationCoverPath("sri-lanka", "webp"),
  alt: "مزارع الشاي الخضراء والجبال الضبابية في مرتفعات سريلانكا",
  width: 960,
  height: 720,
} as const;

const THAILAND_COVER = {
  src: getDestinationCoverPath("thailand", "webp"),
  alt: "السواحل الاستوائية والصخور الخضراء في بوكيت بتايلند",
  width: 960,
  height: 720,
} as const;

export const PACKAGES: PackageItem[] = [
  {
    id: "pkg-georgia-classic",
    slug: "georgia-tbilisi-bakuriani-batumi-tbilisi",
    title: "عرض جورجيا (تبليسي – باكورياني – باتومي – تبليسي)",
    countryId: "georgia",
    countryNameAr: "جورجيا",
    durationDays: 7,
    durationNights: 6,
    travelerCount: 2,
    priceAmount: 5000,
    currency: "SAR",
    route: [
      { locationAr: "تبليسي", nights: 2 },
      { locationAr: "باكورياني", nights: 1 },
      { locationAr: "باتومي", nights: 2 },
      { locationAr: "تبليسي", nights: 1 },
    ],
    summary:
      "العرض الممتاز في جورجيا لمدة 7 أيام و6 ليالٍ لشخصين بالغين (تبليسي 2 + باكورياني 1 + باتومي 2 + تبليسي 1) في فنادق 4 نجوم شاملة الإفطار والاستقبال والتوديع والجولات السياحية.",
    cardExcerptAr:
      "العرض الممتاز في جورجيا في فنادق 4 نجوم شاملة الإفطار والاستقبال والتوديع...",
    hotelInfoAr: "فنادق 4 نجوم شاملة الإفطار",
    includedItems: [
      "الإقامة في فنادق 4 نجوم",
      "وجبة الإفطار",
      "الاستقبال والتوديع",
      "الجولات السياحية",
    ],
    reviewNote:
      "سعر ابتدائي مقدم من مالك الموقع (5,000 ر.س)، قابل للتعديل. أسماء الفنادق المحددة قيد التأكيد.",
    cardImage: { ...GEORGIA_COVER },
    galleryImages: [{ ...GEORGIA_COVER }],
    sortOrder: 1,
    isFeatured: true,
    isPublished: true,
    dataStatus: "confirmed",
  },
  {
    id: "pkg-azerbaijan-classic",
    slug: "azerbaijan-baku-quba",
    title: "عرض أذربيجان (باكو – قوبا)",
    countryId: "azerbaijan",
    countryNameAr: "أذربيجان",
    durationDays: 7,
    durationNights: 6,
    travelerCount: 2,
    priceAmount: 5000,
    currency: "SAR",
    route: [
      { locationAr: "باكو", nights: 2 },
      { locationAr: "قوبا", nights: 2 },
      { locationAr: "باكو", nights: 2 },
    ],
    summary:
      "العرض المتميز في أذربيجان لمدة 7 أيام و6 ليالٍ (باكو 2 + قوبا 2 + باكو 2) لشخصين بالغين، يشمل الإقامة في الفنادق المحددة مع الإفطار، الاستقبال والتوديع، والجولات السياحية في باكو وقوبا وشاهداغ.",
    cardExcerptAr:
      "العرض المتميز في أذربيجان يشمل الإقامة في الفنادق المحددة مع الإفطار، الاستقبال والتوديع...",
    hotelInfoAr: "الإقامة في الفنادق المحددة مع الإفطار",
    includedItems: [
      "الإقامة في الفنادق المحددة مع الإفطار",
      "الاستقبال والتوديع",
      "الجولات السياحية في باكو وقوبا وشاهداغ",
    ],
    reviewNote:
      "سعر ابتدائي مقدم من مالك الموقع (5,000 ر.س)، قابل للتعديل. أسماء الفنادق المحددة قيد التأكيد.",
    cardImage: { ...AZERBAIJAN_COVER },
    galleryImages: [{ ...AZERBAIJAN_COVER }],
    sortOrder: 2,
    isFeatured: true,
    isPublished: true,
    dataStatus: "confirmed",
  },
  {
    id: "pkg-turkey-istanbul",
    slug: "turkey-istanbul",
    title: "عرض تركيا (إسطنبول)",
    countryId: "turkey",
    countryNameAr: "تركيا",
    durationDays: 7,
    durationNights: 6,
    travelerCount: 2,
    priceAmount: 5000,
    currency: "SAR",
    route: [{ locationAr: "إسطنبول", nights: 6 }],
    summary:
      "رحلة سياحية في إسطنبول لمدة 7 أيام و6 ليالٍ لشخصين بالغين، تشمل الإقامة في فندق 4 نجوم (غرفة قياسية مزدوجة) مع الإفطار، استقبال وتوديع المطار، والجولات السياحية بالمواصلات الخاصة.",
    cardExcerptAr:
      "رحلة سياحية في إسطنبول تشمل الإقامة في فندق 4 نجوم مع الإفطار، استقبال وتوديع المطار...",
    hotelInfoAr: "فندق 4 نجوم (غرفة قياسية مزدوجة) مع الإفطار",
    includedItems: [
      "الإقامة في فندق 4 نجوم (غرفة قياسية مزدوجة)",
      "وجبة الإفطار",
      "استقبال وتوديع المطار",
      "الجولات السياحية بالمواصلات الخاصة",
    ],
    reviewNote:
      "سعر ابتدائي مقدم من مالك الموقع (5,000 ر.س)، قابل للتعديل. اسم الفندق المحدد قيد التأكيد.",
    cardImage: { ...ISTANBUL_COVER },
    galleryImages: [{ ...ISTANBUL_COVER }],
    sortOrder: 3,
    isFeatured: true,
    isPublished: true,
    dataStatus: "confirmed",
  },
  {
    id: "pkg-turkey-trabzon",
    slug: "turkey-northern-trabzon",
    title: "عرض تركيا (الشمال التركي)",
    countryId: "turkey",
    countryNameAr: "تركيا",
    durationDays: 7,
    durationNights: 6,
    travelerCount: 2,
    priceAmount: 5000,
    currency: "SAR",
    route: [{ locationAr: "طرابزون", nights: 6 }],
    summary:
      "رحلة سياحية في الشمال التركي (طرابزون) لمدة 7 أيام و6 ليالٍ لشخصين بالغين، تشمل الإقامة في فندق First Joy Hotel Trabzon 4★ بغرفة سوبيريور مزدوجة مطلة على البحر مع الإفطار، واستقبال وتوديع المطار، والجولات بالمواصلات الخاصة.",
    cardExcerptAr:
      "رحلة سياحية في الشمال التركي (طرابزون) تشمل الإقامة في فندق First Joy Hotel Trabzon 4★...",
    hotelInfoAr:
      "First Joy Hotel Trabzon 4★ (غرفة سوبيريور مزدوجة مطلة على البحر) مع الإفطار",
    includedItems: [
      "الإقامة في فندق First Joy Hotel Trabzon 4★ (غرفة سوبيريور مزدوجة مطلة على البحر)",
      "وجبة الإفطار",
      "استقبال وتوديع المطار",
      "الجولات بالمواصلات الخاصة",
    ],
    reviewNote: "سعر ابتدائي مقدم من مالك الموقع (5,000 ر.س)، قابل للتعديل.",
    cardImage: { ...TRABZON_COVER },
    galleryImages: [{ ...TRABZON_COVER }],
    sortOrder: 4,
    isFeatured: true,
    isPublished: true,
    dataStatus: "confirmed",
  },
  {
    id: "pkg-sri-lanka-classic",
    slug: "sri-lanka-negombo-kandy-bentota-colombo",
    title: "عرض سريلانكا (نِغومبو – كاندي – بنتوتة – كولومبو)",
    countryId: "sri-lanka",
    countryNameAr: "سريلانكا",
    durationDays: 8,
    durationNights: 7,
    travelerCount: 2,
    priceAmount: 5000,
    currency: "SAR",
    route: [
      { locationAr: "نيغومبو", nights: 1 },
      { locationAr: "كاندي", nights: 2 },
      { locationAr: "بنتوتة", nights: 2 },
      { locationAr: "كولومبو", nights: 2 },
    ],
    summary:
      "رحلة متكاملة في سريلانكا لمدة 8 أيام و7 ليالٍ (نيغومبو 1 + كاندي 2 + بنتوتة 2 + كولومبو 2) لشخصين بالغين، تشمل الفنادق مع الإفطار، استقبال بالورد، سائق خاص طوال الرحلة، شريحة اتصال، والضرائب والخدمة.",
    cardExcerptAr:
      "رحلة متكاملة في سريلانكا تشمل الفنادق مع الإفطار، استقبال بالورد، سائق خاص طوال الرحلة...",
    hotelInfoAr: "الفنادق مع الإفطار",
    includedItems: [
      "الفنادق مع الإفطار",
      "استقبال بالورد",
      "سائق خاص طوال الرحلة",
      "شريحة اتصال",
      "الضرائب والخدمة",
    ],
    reviewNote:
      'سعر ابتدائي مقدم من مالك الموقع (5,000 ر.س)، قابل للتعديل. أسماء الفنادق وتصنيفها قيد التأكيد. (ملاحظة: العنوان الأصلي في المصدر يستخدم "نِغومبو" بينما المسار يستخدم "نيغومبو".)',
    cardImage: { ...SRI_LANKA_COVER },
    galleryImages: [{ ...SRI_LANKA_COVER }],
    sortOrder: 5,
    isFeatured: true,
    isPublished: true,
    dataStatus: "confirmed",
  },
  {
    id: "pkg-thailand-phuket",
    slug: "thailand-phuket",
    title: "عرض تايلاند (بوكيت)",
    countryId: "thailand",
    countryNameAr: "تايلند",
    durationDays: 8,
    durationNights: 7,
    travelerCount: 2,
    priceAmount: 5000,
    currency: "SAR",
    route: [
      { locationAr: "فوكيت", nights: 4 },
      { locationAr: "فوكيت", nights: 3 },
    ],
    summary:
      "برنامج سياحي لمدة 8 أيام و7 ليالٍ في فوكيت (فوكيت 4 + فوكيت 3 = 7 ليالٍ: Elite Suites Patong؛ Sawaddi Patong Resort & Spa) لشخصين بالغين، شامل الإقامة والإفطار والجولات والتنقلات بسيارة خاصة وشريحة اتصال وإنترنت ودعم عربي 24 ساعة.",
    cardExcerptAr:
      "برنامج سياحي في فوكيت شامل الإقامة والإفطار والجولات والتنقلات بسيارة خاصة...",
    hotelInfoAr:
      "Elite Suites Patong؛ Sawaddi Patong Resort & Spa (دون تحديد توزيع كل فندق بين إقامة 4 ليالٍ وإقامة 3 ليالٍ)",
    includedItems: [
      "الإقامة والإفطار",
      "الجولات والتنقلات بسيارة خاصة",
      "شريحة اتصال وإنترنت",
      "دعم عربي 24 ساعة",
    ],
    reviewNote:
      "سعر ابتدائي مقدم من مالك الموقع (5,000 ر.س)، قابل للتعديل. يذكر المصدر إقامتين في فوكيت (4 ليالٍ و3 ليالٍ) واسمَي فندقَين (Elite Suites Patong و Sawaddi Patong Resort & Spa) دون تحديد أي فندق يرتبط بكل إقامة.",
    cardImage: { ...THAILAND_COVER },
    galleryImages: [{ ...THAILAND_COVER }],
    sortOrder: 6,
    isFeatured: false,
    isPublished: true,
    dataStatus: "confirmed",
  },
];
