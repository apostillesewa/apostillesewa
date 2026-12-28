import { REVIEW_LINKS } from "./company";

const MESSAGE = `Namaste! Thank you for choosing Apostille Sewa. Could you share your honest experience? It takes about a minute: ${REVIEW_LINKS.page}

तपाईंको अनुभव लेखिदिनुहोस्। धन्यवाद!`;

/** Digits for a wa.me link, or null when the country code cannot be known. */
export function whatsappDigits(phone: string): string | null {
  const raw = phone.trim();
  let digits = raw.replace(/\D/g, "");
  if (raw.startsWith("00")) digits = digits.slice(2);
  else if (!raw.startsWith("+") && /^9[678]\d{8}$/.test(digits)) digits = `977${digits}`;
  else if (!raw.startsWith("+") && !/^9779[678]\d{8}$/.test(digits)) return null;
  if (digits.length < 8 || digits.length > 15) return null;
  return digits;
}

/** WhatsApp link with the request typed in. Returns null if the number has no clear country code. */
export function reviewRequestUrl(phone: string): string | null {
  const digits = whatsappDigits(phone);
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(MESSAGE)}` : null;
}
