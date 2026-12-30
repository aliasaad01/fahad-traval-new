import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import App from "./App.tsx";
import "./index.css";
import { SEO_CONFIG } from "./config/seo";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    ttq?: {
      page: () => void;
      track: (event: string, data?: Record<string, unknown>) => void;
      load?: (pixelId: string) => void;
    };
  }
}

function initializeGoogleTagManager() {
  const containerId = SEO_CONFIG.tracking.gtmContainerId;

  if (!containerId || document.getElementById("google-tag-manager")) {
    return;
  }

  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.id = "google-tag-manager";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;

  document.head.appendChild(script);
}

function initializeTikTokPixel() {
  const pixelId = SEO_CONFIG.tracking.tiktokPixelId;

  if (!pixelId || document.getElementById("tiktok-pixel")) {
    return;
  }

  const pixelScript = document.createElement("script");
  pixelScript.id = "tiktok-pixel";

  pixelScript.text = `
    !function (w, d, t) {
      w.TiktokAnalyticsObject = t;
      var ttq = w[t] = w[t] || [];

      ttq.methods = [
        "page", "track", "identify", "instances", "debug",
        "on", "off", "once", "ready", "alias", "group",
        "enableCookie", "disableCookie", "holdConsent",
        "revokeConsent", "grantConsent"
      ];

      ttq.setAndDefer = function (t, e) {
        t[e] = function () {
          t.push([e].concat(
            Array.prototype.slice.call(arguments, 0)
          ));
        };
      };

      for (var i = 0; i < ttq.methods.length; i++) {
        ttq.setAndDefer(ttq, ttq.methods[i]);
      }

      ttq.load = function (e, n) {
        var r = "https://analytics.tiktok.com/i18n/pixel/events.js";
        var s = d.createElement("script");
        s.type = "text/javascript";
        s.async = true;
        s.src = r + "?sdkid=" + e + "&lib=" + t;

        var a = d.getElementsByTagName("script")[0];
        a.parentNode.insertBefore(s, a);
      };

      ttq.load("${pixelId}");
      ttq.page();
    }(window, document, "ttq");
  `;

  document.head.appendChild(pixelScript);
}

function initializeTracking() {
  initializeGoogleTagManager();
  initializeTikTokPixel();
}

initializeTracking();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
);
