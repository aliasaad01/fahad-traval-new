import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { FLOATING_WHATSAPP_COPY } from '@/src/data/siteContent';
import { buildWhatsAppUrl } from '@/src/lib/format';
import { MOTION_EASE } from '@/src/styles';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.17h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.03-.2-.31a8.24 8.24 0 0 1-1.26-4.41c0-4.55 3.7-8.25 8.25-8.25 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.84c0 4.55-3.7 8.25-8.24 8.25Zm4.52-6.18c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  const [showPendingNotice, setShowPendingNotice] = useState(false);
  const timerRef = useRef<number | null>(null);
  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handlePendingClick = () => {
    setShowPendingNotice(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setShowPendingNotice(false);
    }, 5500);
  };

  const dismissNotice = () => {
    setShowPendingNotice(false);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const content = (
    <>
      <span className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-whatsapp-float text-white shadow-floating transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover:scale-105 group-hover:bg-whatsapp-float-hover sm:h-14 sm:w-14">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
      <span className="hidden whitespace-nowrap rounded-sm bg-whatsapp-label-bg px-5 py-2.5 text-caption font-medium text-whatsapp-label-ink shadow-floating sm:inline-flex sm:items-center">
        {FLOATING_WHATSAPP_COPY.promptLabel}
      </span>
    </>
  );

  return (
    <div className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 flex flex-col items-start gap-2.5 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showPendingNotice && (
          <motion.div
            id="floating-whatsapp-notice"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16, ease: MOTION_EASE.standard }}
            className="pointer-events-auto flex max-w-[270px] items-start gap-2 rounded-control border border-border bg-canvas px-3.5 py-2.5 text-caption text-ink shadow-floating sm:max-w-xs"
          >
            <p className="m-0 leading-relaxed">{FLOATING_WHATSAPP_COPY.pendingMessage}</p>
            <button
              type="button"
              onClick={dismissNotice}
              aria-label={FLOATING_WHATSAPP_COPY.dismissLabel}
              className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-ink-muted hover:bg-surface-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={FLOATING_WHATSAPP_COPY.ariaLabel}
          className="pointer-events-auto group inline-flex flex-row items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-inverse"
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          onClick={handlePendingClick}
          aria-label={FLOATING_WHATSAPP_COPY.ariaLabel}
          aria-expanded={showPendingNotice}
          aria-controls="floating-whatsapp-notice"
          className="pointer-events-auto group inline-flex cursor-pointer flex-row items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-inverse"
        >
          {content}
        </button>
      )}
    </div>
  );
}
