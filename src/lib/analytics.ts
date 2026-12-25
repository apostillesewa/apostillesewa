// Paste your GA4 Measurement ID (looks like "G-XXXXXXXXXX") between the quotes.
export const GA_ID = "G-1NDJFETL0Y";

type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  (window as W).gtag?.("event", event, params);
}

/** One listener for every WhatsApp and phone link on the site. */
export function listenForContactClicks() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    const event = a.href.includes("wa.me/") ? "whatsapp_click" : a.href.startsWith("tel:") ? "call_click" : null;
    if (!event) return;
    track(event, {
      cta_page: a.dataset.ctaPage || window.location.pathname,
      cta_service: a.dataset.ctaService || "general",
    });
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
