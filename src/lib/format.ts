import { SITE_CONFIG } from '@/src/data/siteContent';

const westernNumberFormatter = new Intl.NumberFormat(SITE_CONFIG.currency.locale, {
  maximumFractionDigits: 0,
  numberingSystem: 'latn',
});

const westernDecimalFormatter = new Intl.NumberFormat(SITE_CONFIG.currency.locale, {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
  numberingSystem: 'latn',
});

/**
 * Formats integer counts/durations using Western digits (0123456789).
 */
export function formatNumber(value: number): string {
  return westernNumberFormatter.format(value);
}

/**
 * Formats a confirmed Saudi Riyal price using Western digits and the single
 * consistent currency symbol configured in SITE_CONFIG (default: ر.س).
 * Returns null if no confirmed price is supplied.
 */
export function formatSarPrice(amount: number | null | undefined): string | null {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return null;
  }

  return `${westernDecimalFormatter.format(amount)} ${SITE_CONFIG.currency.symbolAr}`;
}

/**
 * Builds a WhatsApp link with an optional Arabic prefilled message.
 * Returns null until a verified WhatsApp number or base URL is configured.
 */
export function buildWhatsAppUrl(message?: string): string | null {
  const { whatsappBaseUrl, whatsappNumber } = SITE_CONFIG.contact;
  const base =
    whatsappBaseUrl ??
    (whatsappNumber ? `https://wa.me/${whatsappNumber.replace(/\D/g, '')}` : null);

  if (!base) {
    return null;
  }

  if (!message) {
    return base;
  }

  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}text=${encodeURIComponent(message)}`;
}

/**
 * Formats package duration using Western digits (0123456789) and natural Arabic units.
 */
export function formatDurationAr(days: number, nights: number): string {
  const daysStr = formatNumber(days);
  const nightsStr = formatNumber(nights);

  const dayLabel =
    days === 1 ? 'يوم واحد' : days === 2 ? 'يومان' : days <= 10 ? `${daysStr} أيام` : `${daysStr} يوماً`;
  const nightLabel =
    nights === 0
      ? 'دون مبيت'
      : nights === 1
        ? 'ليلة واحدة'
        : nights === 2
          ? 'ليلتان'
          : nights <= 10
            ? `${nightsStr} ليالٍ`
            : `${nightsStr} ليلة`;

  return `${dayLabel} / ${nightLabel}`;
}

/**
 * Formats adult traveler count using Western digits (0123456789) and Arabic agreement.
 */
export function formatTravelersAr(count: number): string {
  if (count === 1) return 'بالغ واحد';
  if (count === 2) return 'بالغان';
  if (count <= 10) return `${formatNumber(count)} بالغين`;
  return `${formatNumber(count)} بالغاً`;
}

/**
 * Formats an ordered package route into a compact Arabic itinerary line with Western digits.
 */
export function formatRouteSummaryAr(
  route: readonly { locationAr: string; nights: number }[]
): string {
  if (route.length === 0) return '';
  return route
    .map((stop) => {
      const n = stop.nights;
      const nightsLabel = n === 1 ? 'ليلة' : n === 2 ? 'ليلتان' : `${formatNumber(n)} ليالٍ`;
      return `${stop.locationAr} (${nightsLabel})`;
    })
    .join(' – ');
}

/**
 * Normalizes Arabic and Latin text for forgiving client-side search matching
 * (handles alef variants, ta marbuta, alif maqsura, tatweel, and diacritics).
 */
export function normalizeArabicSearch(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ');
}

/**
 * Returns natural Arabic count wording for filtered package results with Western digits.
 */
export function formatPackageCountAr(count: number): string {
  if (count === 0) return 'لا توجد عروض مطابقة';
  if (count === 1) return 'عرض واحد';
  if (count === 2) return 'عرضان';
  if (count <= 10) return `${formatNumber(count)} عروض`;
  return `${formatNumber(count)} عرضاً`;
}

/**
 * Builds the official prefilled Arabic WhatsApp inquiry message for a specific package.
 * Avoids duplicating "عرض" when the package title already begins with it.
 */
export function buildPackageInquiryMessage(packageTitle: string): string {
  const trimmed = packageTitle.trim();
  const displayTitle = trimmed.startsWith('عرض ') ? trimmed : `عرض ${trimmed}`;
  return `مرحباً، أرغب بالاستفسار عن ${displayTitle}.`;
}

/**
 * Formats traveler count cleanly for cards and modal metadata (Western digits).
 */
export function formatPackageTravelersAr(count: number): string {
  if (count === 1) return 'شخص بالغ واحد';
  if (count === 2) return 'شخصان بالغان';
  if (count <= 10) return `${formatNumber(count)} أشخاص`;
  return `${formatNumber(count)} شخصاً`;
}

/**
 * Formats nights per itinerary stop with Western digits.
 */
export function formatNightCountAr(nights: number): string {
  if (nights === 0) return 'دون مبيت';
  if (nights === 1) return 'ليلة واحدة';
  if (nights === 2) return 'ليلتان';
  if (nights <= 10) return `${formatNumber(nights)} ليالٍ`;
  return `${formatNumber(nights)} ليلة`;
}

/**
 * Formats itinerary stop count with Western digits.
 */
export function formatStopsCountAr(count: number): string {
  if (count === 1) return 'محطة واحدة';
  if (count === 2) return 'محطتان';
  if (count <= 10) return `${formatNumber(count)} محطات`;
  return `${formatNumber(count)} محطة`;
}
