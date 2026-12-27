// Facts for the trust pages. Fill these in with real, current information only.
// An empty page stays hidden: noindex, not in the sitemap, not linked in the footer.

export const FEES: { item: string; governmentFee: string; serviceFee: string; time: string }[] = [
  { item: "Nepal MOFA attestation, per document", governmentFee: "NPR 500", serviceFee: "Written quote", time: "Ask for current timing" },
];
export const FEES_UPDATED = "2026-12-27";

export const REFUND_TERMS: string[] = [
  // "Before we file: ...",
];

export const DOCUMENT_SAFETY: string[] = [
  // These are promises to clients. Change the list if the practice changes.
  "Send a photo first. We tell you which originals are needed and take only those.",
  "When we receive your originals, we send you a written list of them on WhatsApp.",
  "We scan each original before it goes anywhere.",
  "Your originals stay together in one folder marked with your name.",
  "We use them only for the steps you asked for, and tell you when they go to a ministry, an embassy or a courier.",
  "We return them to you, or to a person you name in writing. If we send them by courier, you get the tracking number.",
  "We keep scans only as long as your file and our legal duties need, then delete them. You can ask us to delete them sooner.",
  "If an original is damaged or lost, we tell you as soon as we know and help you apply for a replacement.",
];

export const TEAM: { name: string; role: string; experience: string; photo?: string }[] = [
  { name: "Binita Pahadi", role: "CEO", experience: "" },
];

// Homepage proof. Leave empty until you can show where each number comes from.
export const PROOF = {
  // Copied from the public profiles on 2026-12-25. Update monthly.
  googleRating: "4.9",
  googleReviews: "7",
  reviewsUrl: "https://www.google.com/search?q=Apostille+Sewa#lrd=0x39eb191a4289a843:0x8e5db08f8a11fd1d,1,,,,",
  trustpilotRating: "3.8",
  trustpilotReviews: "2",
  documentsProcessed: "", // e.g. "1,200+"
  replyTime: "", // e.g. "Usually replies within 30 minutes, Sun–Fri"
};

export const REGISTRATION = "409752/83/84"; // company registration number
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

export const REVIEW_LINKS = {
  google: "https://search.google.com/local/writereview?placeid=ChIJQ6iJQhoZ6zkRHf0Rio-wXY4",
  trustpilot: "https://www.trustpilot.com/evaluate/apostillesewa.com",
  trustpilotProfile: "https://www.trustpilot.com/review/apostillesewa.com",
  page: "https://apostillesewa.com/review",
};
