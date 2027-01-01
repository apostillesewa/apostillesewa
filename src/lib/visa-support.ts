import type { Country } from "./countries";

// Optional add-ons that sit beside attestation. Keep every claim true:
// real, checkable reservations only, and no promise about a visa decision.
export const VISA_SUPPORT_PATH = "/visa-support";

export const VISA_ADDONS = [
  {
    id: "form",
    title: "Visa form filling",
    short: "We fill the form from your documents. You check and sign it.",
    detail: "We fill your application from your passport and supporting papers and point out gaps or mismatches. You confirm every answer and sign it yourself.",
  },
  {
    id: "insurance",
    title: "Travel medical insurance",
    short: "Help choosing and buying a policy for your dates.",
    detail: "We help you buy a policy from a licensed insurer that matches your travel dates and the cover your checklist asks for. The insurer issues the policy and handles any claim.",
  },
  {
    id: "flight",
    title: "Flight reservation",
    short: "A checkable booking for your application, not a paid ticket.",
    detail: "Often called a dummy ticket. We arrange a real reservation with a booking reference you can check, for your application. It is not a ticket you can fly on and it can expire, so buy your ticket only after you know the decision.",
  },
  {
    id: "hotel",
    title: "Hotel reservation",
    short: "A real booking, with its cancellation terms shown first.",
    detail: "We book real accommodation for your dates, either a cancellable reservation or a paid stay. You see the price and cancellation terms before we book.",
  },
  {
    id: "readiness",
    title: "Visa File Readiness package",
    short: "A full check of your file before you submit.",
    detail: "We go through your checklist, fill the form, add the insurance and reservations you choose, check that names and dates match across every paper, and hand you one ordered file.",
  },
] as const;

export const VISA_LIMITS = [
  "The embassy or immigration office decides your visa. We cannot promise approval or speed it up.",
  "We never make fake bookings, bank statements, letters or other documents.",
  "Insurance premiums, hotel and airline charges and visa fees are separate from our service charge.",
  "Choosing these add-ons is never required for attestation.",
];

/** A short note where a destination needs one. Nothing is claimed for other countries. */
export function visaNote(c: Country) {
  if (c.region === "Schengen")
    return `For a Schengen short-stay visa, travel medical insurance of at least EUR 30,000 is required. Long-stay rules for ${c.name} can differ.`;
  if (c.slug === "uae")
    return "A UAE work visa needs an authenticated Nepal Police clearance report. In October 2026 it was reported that visit visas no longer need one, so confirm before you apply. Other requirements depend on who files your visa, such as a sponsor, airline or agency.";
  return null;
}

export const visaMessage = (country?: string) =>
  `Hi Apostille Sewa, I would like optional visa file support${country ? ` for ${country}` : ""}.\n\nI need: form / insurance / flight reservation / hotel / full package\nTravel dates: ___`;
