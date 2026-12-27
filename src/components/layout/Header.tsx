import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Menu, MessageCircle, X } from "lucide-react";
import { getDisplayablePackages, getSortedDestinations } from "@/src/data";
import type { Destination, PackageItem } from "@/src/types";
import { HEADER_COPY, SECTION_IDS, SITE_CONFIG } from "@/src/data/siteContent";
import { buildPackageInquiryMessage, buildWhatsAppUrl } from "@/src/lib/format";
import { BUTTON_VARIANTS, CONTAINER_STYLES, MOTION_EASE } from "@/src/styles";

const DESTINATION_LINKS = getSortedDestinations();
const DISPLAYABLE_PACKAGES = getDisplayablePackages();

export interface HeaderProps {
  onSelectPackage?: (
    pkg: PackageItem,
    triggerEl?: HTMLButtonElement | null,
  ) => void;
}

function scrollToSectionHref(href: `#${string}`): void {
  const id = href.slice(1);
  const target = document.getElementById(id);

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Header({ onSelectPackage }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showPendingNotice, setShowPendingNotice] = useState(false);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);

  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const destinationTriggerRef = useRef<HTMLElement | null>(null);

  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!selectedDestination) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedDestination(null);
        window.requestAnimationFrame(() => {
          destinationTriggerRef.current?.focus();
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedDestination]);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string | null,
    href: `#${string}`,
  ) => {
    const target = document.getElementById(href.slice(1));

    setActiveId(id);
    setIsMenuOpen(false);

    if (target) {
      event.preventDefault();
      scrollToSectionHref(href);
    }
  };

  const handleDestinationClick = (
    destination: Destination,
    trigger: HTMLButtonElement,
  ) => {
    destinationTriggerRef.current = trigger;
    setActiveId(destination.slug);
    setIsMenuOpen(false);

    const matchingPackages = DISPLAYABLE_PACKAGES.filter(
      (pkg) => pkg.countryId === destination.id,
    );

    if (matchingPackages.length === 1 && onSelectPackage) {
      setSelectedDestination(null);
      onSelectPackage(matchingPackages[0], trigger);
      return;
    }

    setSelectedDestination(destination);
  };

  const handleCloseDestination = () => {
    setSelectedDestination(null);

    window.requestAnimationFrame(() => {
      destinationTriggerRef.current?.focus();
    });
  };

  const handlePendingWhatsApp = () => {
    setIsMenuOpen(false);
    setShowPendingNotice(true);

    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }

    noticeTimerRef.current = window.setTimeout(() => {
      setShowPendingNotice(false);
    }, 5500);
  };

  const dismissPendingNotice = () => {
    setShowPendingNotice(false);

    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = null;
    }
  };

  const renderContactAction = (fullWidth = false) => {
    const classes = `${BUTTON_VARIANTS.headerPill} ${fullWidth ? "w-full" : ""}`;

    if (whatsappUrl) {
      return (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {HEADER_COPY.whatsappCtaLabel}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={handlePendingWhatsApp}
        aria-expanded={showPendingNotice}
        aria-controls="header-whatsapp-notice"
        className={classes}
      >
        {HEADER_COPY.whatsappCtaLabel}
      </button>
    );
  };

  const destinationPackages = selectedDestination
    ? DISPLAYABLE_PACKAGES.filter(
        (pkg) => pkg.countryId === selectedDestination.id,
      )
    : [];

  return (
    <header className="sticky top-0 z-20 w-full border-b border-border-subtle bg-canvas">
      <div
        className={`${CONTAINER_STYLES.header} flex h-16 items-center justify-between gap-3 sm:gap-4 lg:h-[88px] lg:gap-4 lg:px-5 xl:gap-6 xl:px-8 2xl:px-10`}
      >
        {/* Logo */}
        <a
          href={`#${SECTION_IDS.hero}`}
          onClick={(e) => handleNavClick(e, null, `#${SECTION_IDS.hero}`)}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus xl:gap-2.5"
        >
          <img
            src="/assets/brand/al-fahad-logo.JPG"
            alt={SITE_CONFIG.brand.logoAltAr}
            width={190}
            height={66}
            className="h-12 w-auto max-w-[155px] shrink-0 object-contain sm:h-14 sm:max-w-[180px] lg:h-16 lg:max-w-[210px]"
          />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label={HEADER_COPY.navAriaLabel}
          className="hidden min-w-0 items-center justify-center lg:flex lg:gap-3.5 xl:gap-5 2xl:gap-7"
        >
          {DESTINATION_LINKS.map((destination) => {
            const isActive = activeId === destination.slug;

            return (
              <button
                key={destination.id}
                type="button"
                onClick={(event) =>
                  handleDestinationClick(destination, event.currentTarget)
                }
                aria-haspopup="dialog"
                aria-expanded={selectedDestination?.id === destination.id}
                className={`relative inline-flex shrink-0 items-center whitespace-nowrap border-b-2 py-1.5 font-semibold text-brand-secondary transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus lg:text-[13px] xl:text-[14px] 2xl:text-[15px] ${
                  isActive
                    ? "border-brand-primary text-brand-primary"
                    : "border-transparent hover:border-brand-primary/50"
                }`}
              >
                {destination.nameAr}
              </button>
            );
          })}
        </nav>

        {/* Contact & Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden lg:block">{renderContactAction()}</div>

          <button
            ref={menuToggleRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              isMenuOpen
                ? HEADER_COPY.mobileMenuCloseLabel
                : HEADER_COPY.mobileMenuOpenLabel
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-control text-brand-secondary transition-colors duration-[var(--duration-fast)] hover:bg-brand-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* WhatsApp Notice */}
      <AnimatePresence initial={false}>
        {showPendingNotice && (
          <motion.div
            id="header-whatsapp-notice"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: MOTION_EASE.standard }}
            className="border-t border-border-subtle bg-brand-primary-soft"
          >
            <div
              className={`${CONTAINER_STYLES.header} flex items-center justify-between gap-4 py-2 text-caption text-brand-primary`}
            >
              <p className="m-0 font-medium">
                {HEADER_COPY.whatsappPendingMessage}
              </p>

              <button
                type="button"
                onClick={dismissPendingNotice}
                aria-label={HEADER_COPY.whatsappPendingDismissLabel}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-brand-primary transition-colors hover:bg-brand-primary/10 focus-visible:outline-2 focus-visible:outline-focus"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label={HEADER_COPY.mobileMenuCloseLabel}
              onClick={() => {
                setIsMenuOpen(false);
                menuToggleRef.current?.focus();
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-x-0 top-16 bottom-0 z-30 bg-surface-dark/40 lg:hidden"
            />

            <motion.nav
              id="mobile-nav-drawer"
              aria-label={HEADER_COPY.mobileMenuAriaLabel}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: MOTION_EASE.standard }}
              className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-border bg-canvas shadow-floating lg:hidden"
            >
              <div
                className={`${CONTAINER_STYLES.header} flex flex-col gap-1 py-4`}
              >
                {DESTINATION_LINKS.map((destination) => {
                  const isActive = activeId === destination.slug;

                  return (
                    <button
                      key={destination.id}
                      type="button"
                      onClick={(event) =>
                        handleDestinationClick(destination, event.currentTarget)
                      }
                      aria-haspopup="dialog"
                      aria-expanded={selectedDestination?.id === destination.id}
                      className={`flex min-h-11 items-center rounded-control px-4 text-right text-body font-semibold transition-colors ${
                        isActive
                          ? "bg-brand-primary-soft text-brand-primary"
                          : "text-brand-secondary hover:bg-brand-primary-soft/60 hover:text-brand-primary"
                      }`}
                    >
                      {destination.nameAr}
                    </button>
                  );
                })}

                <div className="mt-3 border-t border-border-subtle pt-4">
                  {renderContactAction(true)}
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Destination Offers / Upcoming Offers Popup */}
      <AnimatePresence>
        {selectedDestination && (
          <motion.div
            key={`destination-backdrop-${selectedDestination.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleCloseDestination}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-surface-dark/65 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="destination-dialog-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: MOTION_EASE.standard }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden rounded-modal border border-border-subtle bg-canvas text-ink shadow-modal"
            >
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border-subtle bg-surface px-5 py-4 sm:px-7 sm:py-5">
                <div className="min-w-0">
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-brand-primary/15 bg-brand-primary-soft px-3 py-1 text-xs font-bold text-brand-primary">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    وجهتنا
                  </span>

                  <h2
                    id="destination-dialog-title"
                    className="font-display text-xl font-bold text-ink sm:text-2xl"
                  >
                    {selectedDestination.nameAr}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleCloseDestination}
                  aria-label="إغلاق نافذة الوجهة"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-canvas text-ink transition-colors hover:bg-brand-primary-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7">
                {selectedDestination.cardImage && (
                  <div className="mb-5 overflow-hidden rounded-media border border-border-subtle bg-surface">
                    <img
                      src={selectedDestination.cardImage.src}
                      alt={selectedDestination.cardImage.alt}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                )}

                {selectedDestination.summary && (
                  <p className="mb-5 text-sm leading-[2] text-ink-secondary">
                    {selectedDestination.summary}
                  </p>
                )}

                {destinationPackages.length > 0 ? (
                  <div>
                    <h3 className="mb-3 font-display text-base font-bold text-ink">
                      العروض المتاحة في {selectedDestination.nameAr}
                    </h3>

                    <div className="space-y-3">
                      {destinationPackages.map((pkg) => {
                        const packageWhatsappUrl = buildWhatsAppUrl(
                          buildPackageInquiryMessage(pkg.title),
                        );

                        return (
                          <div
                            key={pkg.id}
                            className="rounded-media border border-border-subtle bg-surface p-4"
                          >
                            <h4 className="font-semibold leading-relaxed text-ink">
                              {pkg.title}
                            </h4>

                            <p className="mt-1 text-xs text-ink-muted">
                              {pkg.durationDays} أيام · {pkg.durationNights}{" "}
                              ليالٍ
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={(event) => {
                                  if (onSelectPackage) {
                                    const trigger = event.currentTarget;
                                    setSelectedDestination(null);
                                    onSelectPackage(pkg, trigger);
                                  }
                                }}
                                className="inline-flex min-h-10 items-center justify-center rounded-control bg-brand-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                              >
                                عرض التفاصيل
                              </button>

                              {packageWhatsappUrl && (
                                <a
                                  href={packageWhatsappUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-control bg-whatsapp px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                                >
                                  <MessageCircle
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                  استفسر عن العرض
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-modal border border-brand-primary/15 bg-brand-primary-soft p-5 text-center">
                    <MapPin
                      className="mx-auto mb-3 h-8 w-8 text-brand-primary"
                      aria-hidden="true"
                    />

                    <h3 className="font-display text-lg font-bold text-ink">
                      العروض قريباً
                    </h3>

                    <p className="mt-2 text-sm leading-[1.9] text-ink-secondary">
                      نعمل على تجهيز عروض {selectedDestination.nameAr}. تابعنا
                      للاطلاع على البرامج السياحية القادمة.
                    </p>
                  </div>
                )}
              </div>

              <div className="shrink-0 border-t border-border-subtle bg-canvas px-5 py-3 sm:px-7">
                <button
                  type="button"
                  onClick={handleCloseDestination}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-control border border-border bg-surface px-5 py-2.5 text-sm font-bold text-ink-secondary transition-colors hover:border-brand-primary/30 hover:bg-brand-primary-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  إغلاق
                </button>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
