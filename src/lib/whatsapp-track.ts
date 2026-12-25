// Tags a WhatsApp link with page and service names. The click itself is recorded
// by the single listener in lib/analytics.ts.
import { track } from "./analytics";

export function waTrackProps(page: string, service: string) {
  return {
    "data-cta": "whatsapp",
    "data-cta-page": page,
    "data-cta-service": service,
  } as const;
}

/** For flows that open WhatsApp from code instead of a link. */
export function trackWhatsAppClick(page: string, service: string) {
  track("whatsapp_click", { cta_page: page, cta_service: service });
}
