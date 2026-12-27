// ─────────────────────────────────────────────────────────────────────────────
// NEPALIS ABROAD — single config file for NRN Desk + Parent Care.
//
// Edit prices, plan names/features, the areas-served notice and the service
// list here. Every page, card and WhatsApp message reads from this file.
//
// PRICES
//   • `startingFrom` on a service: set to a string such as "NPR 5,000" to show
//     "Starting from NPR 5,000" on that service page. Leave as null to hide it
//     (the page then only shows "Contact us for latest pricing").
//   • `price` on a Parent Care plan: the number/text shown after
//     "Starting from NPR ". Keep "___" until you have a final price.
// ─────────────────────────────────────────────────────────────────────────────

export type NrnServiceSlug =
  | "power-of-attorney"
  | "property-land"
  | "civil-registration"
  | "documents-records"
  | "tax-bank";

export type NrnService = {
  slug: NrnServiceSlug;
  /** Short card / nav title */
  title: string;
  /** Small uppercase eyebrow on the service page */
  tagline: string;
  /** One-line card summary */
  summary: string;
  /** Intro paragraph on the service page (also used as meta description) */
  description: string;
  /** SEO <title> */
  seoTitle: string;
  /** "What's included" list */
  included: string[];
  /** Extra plain-language help, shown below "What's included" */
  guide?: {
    documents: { name: string; from: string; send: string }[];
    steps: string[];
    note: string;
  };
  /** Shown as "Starting from …" when not null */
  startingFrom: string | null;
};

export const NRN_SERVICES: NrnService[] = [
  {
    slug: "power-of-attorney",
    title: "Power of Attorney",
    tagline: "Akhtiyari / Manjurinama from abroad",
    summary: "Drafting, embassy checklist and guidance for a POA used in Nepal.",
    description:
      "We prepare your Power of Attorney (Akhtiyari / Manjurinama) draft through a licensed partner advocate in Nepal, give you the exact document checklist for your embassy appointment, and guide your representative in Nepal once it arrives.",
    seoTitle: "Power of Attorney for Nepal from Abroad (Akhtiyari / Manjurinama) — NRN Desk",
    included: [
      "Eligibility check before you pay — citizen vs. foreign national of Nepali origin",
      "POA draft in Nepali prepared by a licensed partner advocate",
      "Embassy-specific document checklist and appointment guidance",
      "Matching application letter and supporting document list",
      "Guidance for your representative in Nepal (Malpot, court, bank)",
      "WhatsApp updates from one dedicated coordinator",
    ],
    startingFrom: null,
  },
  {
    slug: "property-land",
    title: "Property & Land",
    tagline: "Sale, purchase, naamsari & inheritance",
    summary: "Land sale, purchase, transfer, inheritance and Malpot follow-up.",
    description:
      "Coordination for land and property matters in Nepal while you live abroad — sale and purchase, ownership transfer (naamsari), inheritance and partition (ansabanda), Malpot (Land Revenue Office) follow-up and land tax payments.",
    seoTitle: "Sell, Transfer or Inherit Land in Nepal from Abroad — NRN Desk",
    included: [
      "Land sale and purchase coordination with your authorised representative",
      "Ownership transfer (naamsari) and inheritance-based transfer",
      "Partition (ansabanda) paperwork coordination with partner advocates",
      "Malpot (Land Revenue Office) and Napi follow-up",
      "Annual land / property tax (malpot) payment and receipts",
      "Lalpurja copies, trace maps and status checks sent to you",
    ],
    startingFrom: null,
  },
  {
    slug: "civil-registration",
    title: "Civil Registration",
    tagline: "Birth, marriage, death & migration",
    summary: "Vital event registration, relationship certificates and corrections.",
    description:
      "We coordinate birth, marriage, death and migration registration with the relevant ward office, relationship certificates (natata pramanit), corrections to records, and certified English translation for use abroad.",
    seoTitle: "Birth, Marriage & Death Registration in Nepal from Abroad — NRN Desk",
    included: [
      "Birth, marriage, death and migration registration coordination",
      "Relationship certificate (natata pramanit) applications",
      "Corrections to names, dates and spellings in existing records",
      "Certified English translation of issued certificates",
      "Optional MOFA attestation for use overseas",
      "Scans first, then originals couriered to you abroad",
    ],
    startingFrom: null,
  },
  {
    slug: "documents-records",
    title: "Documents & Records",
    tagline: "Retrieve, translate, attest & courier",
    summary: "Citizenship copies, PCC, transcripts, retrieval and courier abroad.",
    description:
      "Need a document from Nepal? We help retrieve citizenship certificate copies, Police Clearance Certificates, academic transcripts and other records, then translate, attest and courier them to you abroad — or bundle them with our MOFA Attestation service.",
    seoTitle: "Get Nepal Documents Sent Abroad — Citizenship, PCC, Transcripts | NRN Desk",
    included: [
      "Citizenship certificate copy / recommendation coordination",
      "Police Clearance Certificate (PCC) application support",
      "Academic transcripts and certificates from universities and boards",
      "Document retrieval from family or offices in Nepal",
      "Translation + MOFA attestation bundle",
      "Tracked international courier with scan-before-dispatch",
    ],
    guide: {
      documents: [
        {
          name: "Police clearance certificate",
          from: "Nepal Police, applied for online",
          send: "Passport and citizenship copies, photo and your address abroad",
        },
        {
          name: "Citizenship certificate copy",
          from: "District Administration Office",
          send: "A scan of the old certificate, if you have one, and your passport",
        },
        {
          name: "Birth, marriage and relationship certificates",
          from: "Your ward office",
          send: "Citizenship copies of the people named, and your ward number",
        },
        {
          name: "SEE and +2 certificates and transcripts",
          from: "National Examinations Board",
          send: "Scans of the mark sheet or certificate and your registration number",
        },
        {
          name: "University degree and transcripts",
          from: "Your university, for example Tribhuvan University",
          send: "Scans of your mark sheets and your registration number",
        },
      ],
      steps: [
        "Send us the scans on WhatsApp or with the form below.",
        "We check if someone can collect it for you, and send a quote.",
        "You sign the authorization letter or power of attorney we name.",
        "We collect it, attest it if you need that, and send you a scan.",
        "We courier the original to you or hand it to your family.",
      ],
      note: "Some offices ask for the applicant or a close family member in person. We tell you this before you pay.",
    },
    startingFrom: null,
  },
  {
    slug: "tax-bank",
    title: "Tax & Bank",
    tagline: "Tax filing, KYC & dormant accounts",
    summary: "Tax filing coordination, bank KYC, dormant accounts, rental income.",
    description:
      "Keep your financial life in Nepal in order from abroad — tax filing coordination with registered tax practitioners, bank KYC updates, reactivating dormant accounts and support with rental income records.",
    seoTitle: "Nepal Tax Filing, Bank KYC & Dormant Accounts from Abroad — NRN Desk",
    included: [
      "Income tax return coordination with registered tax practitioners",
      "PAN registration and update support",
      "Bank KYC update paperwork and branch follow-up",
      "Dormant account reactivation checklist and coordination",
      "Rental income records and tenant agreement support",
      "Clear list of what must be signed by you vs. your representative",
    ],
    startingFrom: null,
  },
];

export function getNrnService(slug: string): NrnService | undefined {
  return NRN_SERVICES.find((s) => s.slug === slug);
}

// Countries offered in the NRN Desk intake form "Country of residence" dropdown.
export const RESIDENCE_COUNTRIES = [
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "United Arab Emirates",
  "Qatar",
  "Saudi Arabia",
  "Kuwait",
  "Bahrain",
  "Oman",
  "Germany",
  "Portugal",
  "Other Europe",
  "Japan",
  "South Korea",
  "Malaysia",
  "India",
  "Other",
];

// ── PARENT CARE ─────────────────────────────────────────────────────────────

export type CarePlan = {
  id: "basic" | "standard" | "premium";
  name: string;
  /** Shown as "Starting from NPR {price} / month" */
  price: string;
  blurb: string;
  features: string[];
  /** Highlights the card with a "Most chosen" badge */
  highlighted?: boolean;
};

export const CARE_PLANS: CarePlan[] = [
  {
    id: "basic",
    name: "Basic",
    price: "___",
    blurb: "Regular check-ins and peace of mind.",
    features: [
      "1 scheduled home visit per month",
      "Photo / video update after every visit",
      "Medicine refill coordination",
      "Monthly WhatsApp report to family",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    price: "___",
    blurb: "Visits plus hands-on appointment support.",
    highlighted: true,
    features: [
      "2 scheduled home visits per month",
      "1 doctor appointment escort per month",
      "Medicine refills and home delivery",
      "Bill and utility payment coordination",
      "Monthly report + call with your care manager",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "___",
    blurb: "Weekly presence and priority coordination.",
    features: [
      "Weekly scheduled home visits",
      "Doctor appointment escorts as needed",
      "Nurse / caregiver coordination via licensed partner agencies",
      "Priority emergency hospital coordination",
      "Bills, utilities and errands handled",
      "Fortnightly video call with your care manager",
    ],
  },
];

/** Areas-served notice on /parent-care. */
export const PARENT_CARE_AREAS = "Currently Kathmandu Valley (expanding soon)";
