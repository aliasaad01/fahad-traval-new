import { useRef, useState } from "react";
import { FloatingWhatsApp, Footer, Header } from "@/src/components/layout";
import { PackageDetailsModal } from "@/src/components/ui";
import {
  BrandStatement,
  CustomerReviews,
  FeaturedBenefits,
  Hero,
  PackageListing,
  PackageSlider,
  WorldGlobe,
} from "@/src/sections";
import { SITE_CONFIG } from "@/src/data/siteContent";
import type { PackageItem } from "@/src/types";

/**
 * Al-Fahad Tourism (الفهد للسياحة) — Header, Hero, Featured Benefits, Package Listing,
 * Animated Editorial Brand Statement, Package Details Modal, and Floating WhatsApp.
 * The destination discovery section and subsequent homepage sections will be added after approval.
 */
export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(
    null,
  );
  const modalTriggerRef = useRef<HTMLElement | null>(null);

  const handleSelectPackage = (
    pkg: PackageItem,
    triggerEl?: HTMLButtonElement | null,
  ) => {
    modalTriggerRef.current =
      triggerEl ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
    setSelectedPackage(pkg);
  };

  const handleCloseModal = () => {
    setSelectedPackage(null);
  };

  return (
    <div
      dir={SITE_CONFIG.dir}
      lang={SITE_CONFIG.lang}
      className="min-h-dvh bg-canvas text-ink"
    >
      <Header />
      <main>
        <Hero />
        <FeaturedBenefits />
        <PackageListing
          selectedPackageId={selectedPackage?.id ?? null}
          onSelectPackage={handleSelectPackage}
        />
        <BrandStatement />
        <WorldGlobe />
        <PackageSlider onSelectPackage={handleSelectPackage} />
        <CustomerReviews />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <PackageDetailsModal
        pkg={selectedPackage}
        onClose={handleCloseModal}
        returnFocusRef={modalTriggerRef}
      />
    </div>
  );
}
