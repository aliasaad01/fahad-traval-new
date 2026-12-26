import { getDestinationCoverPath } from "./assetPaths";
import type { Destination } from "@/src/types";

/**
 * Approved destinations registry for Al-Fahad Tourism (PROJECT_SPECIFICATION.md §2).
 * Only these 9 destinations are in scope. Each links to its distinct optimized
 * destination WebP cover under `public/images/destinations/{slug}/cover.webp`.
 * `isPublished` remains false until owner approval.
 */
export const DESTINATIONS: Destination[] = [
  {
    id: "georgia",
    slug: "georgia",
    nameAr: "جورجيا",
    nameEn: "Georgia",
    cardImage: {
      src: getDestinationCoverPath("georgia", "webp"),
      alt: "إطلالة على مدينة تبليسي القديمة وجبال القوقاز في جورجيا",
      width: 960,
      height: 720,
    },
    summary: null,
    sortOrder: 1,
    isPublished: false,
  },
  {
    id: "azerbaijan",
    slug: "azerbaijan",
    nameAr: "أذربيجان",
    nameEn: "Azerbaijan",
    cardImage: {
      src: getDestinationCoverPath("azerbaijan", "webp"),
      alt: "الواجهة البحرية وأبراج الشعلة في مدينة باكو في أذربيجان",
      width: 960,
      height: 720,
    },
    summary: null,
    sortOrder: 2,
    isPublished: false,
  },
  {
    id: "maldives",
    slug: "maldives",
    nameAr: "المالديف",
    nameEn: "Maldives",
    cardImage: {
      src: getDestinationCoverPath("maldives", "webp"),
      alt: "فلل فوق المياه الفيروزية الصافية في جزر المالديف",
      width: 960,
      height: 720,
    },
    summary: null,
    sortOrder: 3,
    isPublished: false,
  },
  {
    id: "sri-lanka",
    slug: "sri-lanka",
    nameAr: "سريلانكا",
    nameEn: "Sri Lanka",
    cardImage: {
      src: getDestinationCoverPath("sri-lanka", "webp"),
      alt: "مزارع الشاي الخضراء والجبال الضبابية في مرتفعات سريلانكا",
      width: 960,
      height: 720,
    },
    summary: null,
    sortOrder: 4,
    isPublished: false,
  },
  {
    id: "turkey",
    slug: "turkey",
    nameAr: "تركيا",
    nameEn: "Turkey",
    cardImage: {
      src: getDestinationCoverPath("turkey", "webp"),
      alt: "إطلالة الغروب على مضيق البوسفور والمساجد التاريخية في إسطنبول",
      width: 960,
      height: 720,
    },
    summary: null,
    sortOrder: 5,
    isPublished: false,
  },
  {
    id: "thailand",
    slug: "thailand",
    nameAr: "تايلند",
    nameEn: "Thailand",
    cardImage: {
      src: getDestinationCoverPath("thailand", "webp"),
      alt: "السواحل الاستوائية والصخور الخضراء في بوكيت بتايلند",
      width: 960,
      height: 720,
    },
    summary: null,
    sortOrder: 6,
    isPublished: false,
  },
  {
    id: "russia",
    slug: "russia",
    nameAr: "روسيا",
    nameEn: "Russia",
    cardImage: {
      src: getDestinationCoverPath("russia", "webp"),
      alt: "الساحة الحمراء وكاتدرائية القديس باسيل في موسكو عند الغسق",
      width: 960,
      height: 720,
    },
    summary: null,
    sortOrder: 7,
    isPublished: false,
  },
  {
    id: "bosnia",
    slug: "bosnia",
    nameAr: "البوسنة",
    nameEn: "Bosnia",
    cardImage: {
      src: getDestinationCoverPath("bosnia", "webp"),
      alt: "الجسر الحجري التاريخي في موستار ونهر نيريتفا في البوسنة والهرسك",
      width: 960,
      height: 720,
    },
    summary: null,
    sortOrder: 8,
    isPublished: false,
  },
  {
    id: "mauritius",
    slug: "mauritius",
    nameAr: "موريشيوس",
    nameEn: "Mauritius",
    cardImage: {
      src: getDestinationCoverPath("mauritius", "webp"),
      alt: "جبل لو مورن والبحيرة الفيروزية والشاطئ الرملي في موريشيوس",
      width: 960,
      height: 720,
    },
    summary: null,
    sortOrder: 9,
    isPublished: false,
  },
];
