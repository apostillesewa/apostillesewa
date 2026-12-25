import type { CountryCode } from "@/components/site/Flag";

export type Region = "Gulf" | "Schengen" | "EU (non-Schengen)" | "Non-EU";

export type RouteStep = { step: string; detail: string };

export type Country = {
  slug: string;
  name: string;
  code: CountryCode;
  region: Region;
  note: string;
  /** Words matched against article slugs to find related guides. */
  keywords: string[];
  featured?: boolean;
  /** Verified route. Leave out to show the general route with a "confirmed per file" note. */
  steps?: RouteStep[];
  /** Official source for the route, and the date it was checked. */
  source?: { label: string; url: string; checked: string };
};

const PREPARE: RouteStep = {
  step: "Verify at source",
  detail: "Notary, board, university or Ministry of Education verification, depending on the document.",
};
const MOFA: RouteStep = {
  step: "Nepal MOFA attestation",
  detail: "Attestation by the Consular Services Department, Ministry of Foreign Affairs.",
};

export const GENERAL_STEPS: RouteStep[] = [
  PREPARE,
  MOFA,
  { step: "Destination mission", detail: "Where the file goes depends on the country and visa type. We confirm it before you pay." },
  { step: "Return", detail: "You get a scan first, then collect the originals or receive them by courier." },
];

export const COUNTRIES: Country[] = [
  {
    slug: "uae", code: "AE", name: "UAE", region: "Gulf", featured: true,
    keywords: ["uae"],
    note: "Work, family, study and business documents. Nepal MOFA first, then one online UAE application.",
    steps: [
      PREPARE,
      MOFA,
      { step: "Online UAE application", detail: "Applied on mofa.gov.ae with UAE Pass. It covers the UAE Embassy in Kathmandu and UAE MOFA." },
      { step: "Original pickup and return", detail: "An approved provider collects the original. You receive the digital attestation by email and the original by courier." },
    ],
    source: { label: "UAE Ministry of Foreign Affairs", url: "https://www.mofa.gov.ae/en/Missions/Kathmandu/Services/Services-for-Individuals/Attestation-Information", checked: "December 2026" },
  },
  { slug: "saudi-arabia", code: "SA", name: "Saudi Arabia", region: "Gulf", featured: true, keywords: ["saudi"], note: "Document attestation for Saudi work and family visas." },
  { slug: "qatar", code: "QA", name: "Qatar", region: "Gulf", featured: true, keywords: ["qatar"], note: "Document attestation for Qatar work, family and study visas." },
  { slug: "kuwait", code: "KW", name: "Kuwait", region: "Gulf", keywords: ["kuwait"], note: "Document attestation for Kuwait visa applications." },
  { slug: "poland", code: "PL", name: "Poland", region: "Schengen", featured: true, keywords: ["poland"], note: "Documents for work permits and national visas." },
  {
    slug: "germany", code: "DE", name: "Germany", region: "Schengen", featured: true,
    keywords: ["german"],
    note: "Germany does not legalize Nepali documents. We help with attestation, translation and verification preparation.",
    steps: [
      { step: "Read your checklist", detail: "Your university, uni-assist or visa checklist says whether you need certified copies, translation or attestation." },
      { step: "Attestation if asked", detail: "Ministry of Education and MOFA attestation only where your checklist asks for it." },
      { step: "Translation", detail: "German or English translation of Nepali documents." },
      { step: "Verification on request", detail: "If a German authority asks, the embassy verifies documents. Applicants cannot order this themselves." },
    ],
    source: { label: "German mission information sheet (2020)", url: "https://amman.diplo.de/resource/blob/2006282/41a975df4d2d7d3fcd13dbbaa1d75296/merkblatt-nepal-data.pdf", checked: "December 2026" },
  },
  { slug: "croatia", code: "HR", name: "Croatia", region: "Schengen", featured: true, keywords: ["croatia"], note: "Documents for seasonal and work permits." },
  { slug: "malta", code: "MT", name: "Malta", region: "Schengen", featured: true, keywords: ["malta"], note: "Documents for Single Permit applications." },
  { slug: "portugal", code: "PT", name: "Portugal", region: "Schengen", featured: true, keywords: ["portugal"], note: "PCC and supporting documents for work visas and residence permits." },
  { slug: "cyprus", code: "CY", name: "Cyprus", region: "EU (non-Schengen)", keywords: ["cyprus"], note: "Documents for work and student permits." },
  { slug: "austria", code: "AT", name: "Austria", region: "Schengen", keywords: ["austria"], note: "Documents for Red-White-Red Card and work applications." },
  { slug: "belgium", code: "BE", name: "Belgium", region: "Schengen", keywords: ["belgium"], note: "Documents for Belgian visa applications." },
  { slug: "bulgaria", code: "BG", name: "Bulgaria", region: "Schengen", keywords: ["bulgaria", "bulgarian"], note: "PCC and SLC legalization for Bulgarian work visas." },
  { slug: "czech-republic", code: "CZ", name: "Czech Republic", region: "Schengen", keywords: ["czech"], note: "Superlegalization for Czech visa applications." },
  { slug: "denmark", code: "DK", name: "Denmark", region: "Schengen", keywords: ["denmark"], note: "Documents for SIRI visa applications." },
  {
    slug: "italy", code: "IT", name: "Italy", region: "Schengen", featured: true,
    keywords: ["italy"],
    note: "Legalization and Declaration of Value for study, scholarship and work.",
    steps: [
      PREPARE,
      MOFA,
      { step: "Italian translation", detail: "Required for legalization. For a Declaration of Value, only if the Italian institution asks." },
      { step: "Submission in Kathmandu", detail: "Legalization at the Honorary Consulate General of Italy. Declaration of Value through VFS Kathmandu." },
    ],
    source: { label: "Consulate of Italy procedure", url: "https://conscalcutta.esteri.it/wp-content/uploads/2026/08/Legalization-procedure_Nepal.pdf", checked: "December 2026" },
  },
  { slug: "lithuania", code: "LT", name: "Lithuania", region: "Schengen", keywords: ["lithuania"], note: "PCC legalization for Lithuanian applications." },
  { slug: "romania", code: "RO", name: "Romania", region: "Schengen", keywords: ["romania"], note: "Documents for Romanian work permits and study visas." },
  { slug: "slovenia", code: "SI", name: "Slovenia", region: "Schengen", keywords: ["slovenia"], note: "PCC and passport legalization through the Embassy of Slovenia, New Delhi." },
  { slug: "spain", code: "ES", name: "Spain", region: "Schengen", keywords: ["spain"], note: "Document and PCC legalization through the Embassy of Spain, New Delhi." },
  { slug: "ireland", code: "IE", name: "Ireland", region: "EU (non-Schengen)", keywords: ["ireland"], note: "Documents through the Embassy of Ireland, New Delhi." },
  { slug: "united-kingdom", code: "GB", name: "United Kingdom", region: "Non-EU", keywords: ["uk-"], note: "Attestation and translation for UK visa applications." },
];

export function getCountry(slug: string) {
  return COUNTRIES.find((c) => c.slug === slug);
}

/** "attestation" for Gulf countries, "legalization" elsewhere. */
export function processWord(c: Country) {
  return c.region === "Gulf" ? "attestation" : "legalization";
}
