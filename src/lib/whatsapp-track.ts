// Lead-source tracking for WhatsApp CTAs.
//
// Every NRN Desk / Parent Care WhatsApp button carries:
//   data-cta="whatsapp" data-cta-page="<page>" data-cta-service="<service>"
// and fires `trackWhatsAppClick` on click. That pushes a `whatsapp_click`
// event to window.dataLayer (Google Tag Manager) and calls gtag() if GA4 is
// installed. If neither exists the click is a no-op apart from navigation, so
// it is safe to ship before analytics is set up.

type DataLayerWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

export function trackWhatsAppClick(page: string, service: string) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  const payload = { event: "whatsapp_click", cta_page: page, cta_service: service };
  try {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push(payload);
    if (typeof w.gtag === "function") {
      w.gtag("event", "whatsapp_click", { cta_page: page, cta_service: service });
    }
  } catch {
    /* never block the WhatsApp link */
  }
}

/** Spread onto an <a> to tag it for analytics. */
export function waTrackProps(page: string, service: string) {
  return {
    "data-cta": "whatsapp",
    "data-cta-page": page,
    "data-cta-service": service,
    onClick: () => trackWhatsAppClick(page, service),
  } as const;
}
