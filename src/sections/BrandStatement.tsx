import { BRAND_STATEMENT_CONTENT, SECTION_IDS } from '@/src/data/siteContent';
import { CONTAINER_STYLES } from '@/src/styles';

const PHRASE_ALIGNMENT_CLASSES = [
  'md:self-start md:ps-6 lg:ps-12 xl:ps-20',
  'md:self-center',
  'md:self-end md:pe-6 lg:pe-12 xl:pe-20',
] as const;

/**
 * Animated Editorial Brand Statement Section for رحلات فهد.
 * Placed directly after PackageListing and before the upcoming destination discovery section.
 *
 * Background architecture (CSS-only, zero React state animation):
 * - Layer A (`editorial-cloud-a`, 14s): large brand-green glow drifting right -> left.
 * - Layer B (`editorial-cloud-b`, 17s): deep teal-emerald glow moving diagonally opposite.
 * - Layer C (`editorial-cloud-c`, 12s): diffuse pale-emerald glow expanding & contracting.
 * - Layer D (`editorial-cloud-d`, 21s, sm+): soft white mist veil blending between green clouds.
 *
 * Text layer is completely stationary, sharp, and independent from the moving background.
 * Under `prefers-reduced-motion: reduce`, CSS halts all cloud movement cleanly.
 */
export function BrandStatement() {
  const [firstPhrase, secondPhrase, thirdPhrase] = BRAND_STATEMENT_CONTENT.phrases;
  const phrases = [firstPhrase, secondPhrase, thirdPhrase] as const;

  return (
    <section
      id={SECTION_IDS.statement}
      aria-label={BRAND_STATEMENT_CONTENT.ariaLabelAr}
      className="relative isolate w-full overflow-hidden border-t border-border-subtle bg-canvas py-20 text-ink sm:py-24 md:py-28 lg:py-36 xl:py-40"
    >
      {/* Decorative Continuous Ambient Green & White Cloud Layers (hidden from assistive tech) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-gradient-to-b from-canvas via-brand-primary-soft/55 to-canvas"
      >
        <div
          className="editorial-cloud-layer editorial-cloud-a absolute -top-[16%] start-[8%] h-[108%] w-[86%] max-w-[78rem] rounded-full will-change-[transform,opacity] sm:start-[12%] sm:w-[68%]"
        />
        <div
          className="editorial-cloud-layer editorial-cloud-b absolute -bottom-[18%] end-[6%] h-[104%] w-[84%] max-w-[74rem] rounded-full will-change-[transform,opacity] sm:end-[10%] sm:w-[66%]"
        />
        <div
          className="editorial-cloud-layer editorial-cloud-c absolute top-[8%] start-[10%] h-[88%] w-[82%] max-w-[66rem] rounded-full will-change-[transform,opacity] sm:start-[18%] sm:w-[64%]"
        />
        <div
          className="editorial-cloud-layer editorial-cloud-d absolute top-[14%] start-[22%] hidden h-[76%] w-[56%] max-w-[54rem] rounded-full will-change-[transform,opacity] sm:block"
        />

        {/* Soft luminous white edge fades for calm transitions with adjacent sections */}
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-canvas to-transparent sm:h-20" />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-canvas to-transparent sm:h-20" />
      </div>

      {/* Independent Stationary Typographic Layer */}
      <div className={`${CONTAINER_STYLES.wide} relative z-10`}>
        <ul className="m-0 flex list-none flex-col items-center gap-6 p-0 text-center sm:gap-8 md:gap-10 lg:gap-12">
          {phrases.map((phrase, index) => (
            <li
              key={phrase}
              className={`max-w-full ${PHRASE_ALIGNMENT_CLASSES[index]}`}
            >
              <span className="block whitespace-nowrap font-display text-[clamp(2.25rem,10.5vw,3.5rem)] font-bold leading-[1.22] tracking-normal text-ink sm:text-[clamp(2.75rem,7.8vw,4.25rem)] md:text-[clamp(3.25rem,6.5vw,5rem)] lg:text-[clamp(4rem,5.8vw,5.75rem)]">
                {phrase}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
