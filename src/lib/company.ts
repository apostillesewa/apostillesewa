// Facts for the trust pages. Fill these in with real, current information only.
// An empty page stays hidden: noindex, not in the sitemap, not linked in the footer.

export const FEES: { item: string; governmentFee: string; serviceFee: string; time: string }[] = [
  // { item: "MOFA attestation, per page", governmentFee: "NPR ...", serviceFee: "NPR ...", time: "... working days" },
];
export const FEES_UPDATED = ""; // "2027-01-05"

export const REFUND_TERMS: string[] = [
  // "Before we file: ...",
];

export const DOCUMENT_SAFETY: string[] = [
  // Write only what you really do, e.g. "You get a numbered receipt for every original."
];

export const TEAM: { name: string; role: string; experience: string; photo?: string }[] = [
  // { name: "...", role: "Checks Gulf files", experience: "..." },
];

export const REGISTRATION = ""; // company registration number
export const OFFICE_ADDRESS = ""; // full street address

export type TrustPage = { to: "/fees" | "/document-safety" | "/our-team"; label: string };

export function publishedTrustPages(): TrustPage[] {
  const pages: (TrustPage & { ready: boolean })[] = [
    { to: "/fees", label: "Fees", ready: FEES.length > 0 },
    { to: "/document-safety", label: "Document safety", ready: DOCUMENT_SAFETY.length > 0 },
    { to: "/our-team", label: "Our team", ready: TEAM.length > 0 },
  ];
  return pages.filter((p) => p.ready).map(({ to, label }) => ({ to, label }));
}
