import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { getDestinationAnchorId, getSortedDestinations } from "@/src/data";
import { HEADER_COPY, SECTION_IDS, SITE_CONFIG } from "@/src/data/siteContent";
import { buildWhatsAppUrl } from "@/src/lib/format";
import { BUTTON_VARIANTS, CONTAINER_STYLES, MOTION_EASE } from "@/src/styles";

const DESTINATION_LINKS = getSortedDestinations().map((destination) => {
  const anchorId = getDestinationAnchorId(destination.slug);
  return {
    id: anchorId,
    slug: destination.slug,
    labelAr: destination.nameAr,
    href: `#${anchorId}` as `#${string}`,
  };
});

function scrollToSectionHref(href: `#${string}`): void {
  const id = href.slice(1);
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showPendingNotice, setShowPendingNotice] = useState(false);

  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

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

  return (
    <header className="sticky top-0 z-20 w-full bg-canvas">
      <div
        className={`${CONTAINER_STYLES.header} flex h-16 items-center justify-between gap-3 sm:gap-4 lg:h-[73px] lg:gap-4 lg:px-5 xl:gap-6 xl:px-8 2xl:px-10`}
      >
        {/* Far Right (RTL Start): Supplied Al-Fahad Tourism Logo & Wordmark */}
        <a
          href={`#${SECTION_IDS.hero}`}
          onClick={(e) => handleNavClick(e, null, `#${SECTION_IDS.hero}`)}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus xl:gap-2.5"
        >
          <img
            src={SITE_CONFIG.brand.logoPath}
            alt={SITE_CONFIG.brand.logoAltAr}
            width={44}
            height={44}
            className="h-9 w-9 shrink-0 rounded-full object-contain xl:h-10 xl:w-10 2xl:h-11 2xl:w-11"
          />
          <span className="font-display text-[15px] font-bold text-brand-secondary xl:text-base 2xl:text-lg">
            {SITE_CONFIG.brand.nameAr}
          </span>
        </a>

        {/* Middle: All 9 approved destination links in ONE horizontal row (lg+) */}
        <nav
          aria-label={HEADER_COPY.navAriaLabel}
          className="hidden min-w-0 items-center justify-center lg:flex lg:gap-3.5 xl:gap-5 2xl:gap-7"
        >
          {DESTINATION_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id, link.href)}
                aria-current={isActive ? "true" : undefined}
                className={`relative inline-flex shrink-0 items-center whitespace-nowrap border-b-2 py-1.5 font-semibold text-brand-secondary transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus lg:text-[13px] xl:text-[14px] 2xl:text-[15px] ${
                  isActive
                    ? "border-brand-secondary text-brand-primary"
                    : "border-transparent hover:border-brand-secondary/50"
                }`}
              >
                {link.labelAr}
              </a>
            );
          })}
        </nav>

        {/* Far Left (RTL End): Rounded green contact button + mobile menu toggle (< lg) */}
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

      {/* Inline accessible notice when WhatsApp contact is not yet verified */}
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

      {/* Mobile & narrow tablet drawer listing all 9 destinations */}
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
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: MOTION_EASE.standard }}
              className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-border bg-canvas shadow-floating lg:hidden"
            >
              <div
                className={`${CONTAINER_STYLES.header} flex flex-col gap-1 py-4`}
              >
                {DESTINATION_LINKS.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.id, link.href)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex min-h-11 items-center rounded-control px-4 text-body font-semibold transition-colors ${
                        isActive
                          ? "bg-brand-primary-soft text-brand-primary"
                          : "text-brand-secondary hover:bg-brand-primary-soft/60 hover:text-brand-primary"
                      }`}
                    >
                      {link.labelAr}
                    </a>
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
    </header>
  );
}
