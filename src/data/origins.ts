// Content for /from/{country}: documents issued in other South Asian countries.
// Every fact needs a source. Recheck every six months and when a law changes.

export type OriginPage = {
  slug: string;
  country: string;
  adjective: string;
  metaTitle: string;
  description: string;
  answer: string;
  /** European countries where the apostille does not work. */
  notAccepted: string;
  rules: { label: string; text: string }[];
  steps: { step: string; detail: string }[];
  mistakes: string[];
  sources: { label: string; url: string }[];
  checked: string;
};

const CHECKED = "27 December 2026";

const TREATY = {
  label: "Dutch treaty database: apostille objections",
  url: "https://treatydatabase.overheid.nl/en/Verdrag/Details/009051_db.html",
};
const PAY = (country: string) => ({
  label: "Paying us",
  text: `We hold a bank account in ${country}. Account details are on your invoice only.`,
});

export const ORIGIN_PAGES: OriginPage[] = [
  {
    slug: "india",
    country: "India",
    adjective: "Indian",
    metaTitle: "Indian Documents for Europe: Apostille Route",
    description:
      "Using an Indian document in Europe: state verification, MEA apostille, and why Germany is different. Free photo check.",
    answer:
      "Most European countries accept an apostille from India's Ministry of External Affairs (MEA). Germany does not.",
    notAccepted:
      "Germany neither accepts the Indian apostille nor legalises Indian documents. German missions verify documents case by case.",
    rules: [
      {
        label: "State step first",
        text: "The document is verified by the state where it was issued, before MEA.",
      },
      {
        label: "Where to hand it in",
        text: "MEA does not take documents directly. Its designated outsourced agencies do.",
      },
      {
        label: "Government fee",
        text: "Rs 50 per apostille, plus the agency's service and scanning charges.",
      },
      PAY("India"),
    ],
    steps: [
      {
        step: "State authentication",
        detail: "Personal, educational and commercial papers go to different offices.",
      },
      { step: "MEA apostille", detail: "Through a designated outsourced agency." },
      {
        step: "Translation",
        detail: "Into the language the receiving office asks for.",
      },
    ],
    mistakes: [
      "Skipping the state verification.",
      "Getting an apostille for Germany and expecting it to be accepted.",
      "Translating before you know which translator is accepted.",
    ],
    sources: [
      { label: "MEA: attestation and apostille", url: "https://www.mea.gov.in/apostille-menu.htm" },
      {
        label: "German missions in India: document verification",
        url: "https://india.diplo.de/in-en/service/2775256-2775256",
      },
    ],
    checked: CHECKED,
  },
  {
    slug: "bangladesh",
    country: "Bangladesh",
    adjective: "Bangladeshi",
    metaTitle: "Bangladeshi Documents for Europe: e-Apostille",
    description:
      "Using a Bangladeshi document in Europe: e-Apostille through myGov, and the European countries that do not accept it.",
    answer:
      "Bangladesh issues an online e-Apostille, but several European countries do not accept it. Check your country first.",
    notAccepted:
      "Austria, Belgium, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Lithuania and the Netherlands.",
    rules: [
      { label: "Since", text: "The apostille has worked from 30 March 2025." },
      {
        label: "How to apply",
        text: "Online through the government's myGov platform, for the Ministry of Foreign Affairs.",
      },
      {
        label: "Checking it",
        text: "The e-Apostille carries a QR code so the receiving office can verify it.",
      },
      PAY("Bangladesh"),
    ],
    steps: [
      {
        step: "Get the right original",
        detail: "With the signature or seal the Ministry recognises.",
      },
      {
        step: "Apply for the e-Apostille",
        detail: "Upload the document on myGov and pay the fee.",
      },
      {
        step: "If your country objected",
        detail: "Do not rely on the apostille. Ask us for the embassy or verification route.",
      },
      { step: "Translation", detail: "Into the language the receiving office asks for." },
    ],
    mistakes: [
      "Assuming every European country accepts the e-Apostille.",
      "Uploading a copy without the recognised signature or seal.",
      "Translating before you know which translator is accepted.",
    ],
    sources: [
      {
        label: "Embassy of Bangladesh, The Hague: document attestation",
        url: "https://hague.mofa.gov.bd/pages/static-pages/attestation-of-documents-695d21c101f260dcf5c90aa9",
      },
      {
        label: "HCCH: apostille status table",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      },
      TREATY,
    ],
    checked: CHECKED,
  },
  {
    slug: "pakistan",
    country: "Pakistan",
    adjective: "Pakistani",
    metaTitle: "Pakistani Documents for Europe: Apostille Route",
    description:
      "Using a Pakistani document in Europe: MOFA apostille, online application, and the European countries that do not accept it.",
    answer:
      "Pakistan's Ministry of Foreign Affairs issues apostilles, but several European countries do not accept them. Check your country first.",
    notAccepted: "Austria, Czechia, Denmark, Finland, Germany, Greece, the Netherlands and Poland.",
    rules: [
      { label: "Since", text: "The apostille has worked from 9 March 2023." },
      {
        label: "How to apply",
        text: "Create the application online at the MOFA apostille portal.",
      },
      {
        label: "Electronic option",
        text: "Since 12 October 2026 MOFA also takes documents electronically and emails an e-certificate.",
      },
      PAY("Pakistan"),
    ],
    steps: [
      {
        step: "Attest at the issuing body",
        detail: "Board certificates go to IBCC and university degrees to HEC before MOFA.",
      },
      { step: "Apply online", detail: "At apostille.mofa.gov.pk, with both sides of your CNIC." },
      {
        step: "Send the document",
        detail:
          "As the portal directs: electronically, or through an authorised courier for an extra charge.",
      },
      {
        step: "If your country objected",
        detail: "Do not rely on the apostille. Ask us for the embassy or verification route.",
      },
    ],
    mistakes: [
      "Assuming every European country accepts the apostille.",
      "Going to MOFA before IBCC or HEC has attested your certificate or degree.",
      "Paying an agent before checking the fee on the official portal.",
    ],
    sources: [
      {
        label: "Pakistan MOFA: attestation of documents",
        url: "https://mofa.gov.pk/consular-service-attestation-of-documents",
      },
      {
        label: "HCCH: apostille status table",
        url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
      },
      TREATY,
    ],
    checked: CHECKED,
  },
  {
    slug: "sri-lanka",
    country: "Sri Lanka",
    adjective: "Sri Lankan",
    metaTitle: "Sri Lankan Documents for Europe: Attestation",
    description:
      "Using a Sri Lankan document in Europe: Consular Affairs Division attestation through e-DAS, then the embassy step. Free photo check.",
    answer:
      "Sri Lanka does not issue apostilles. Attest at the Ministry of Foreign Affairs, then follow the receiving country's embassy step.",
    notAccepted: "Sri Lanka is not in the apostille system, so no European country receives one.",
    rules: [
      {
        label: "Who attests",
        text: "The Consular Affairs Division of the Ministry of Foreign Affairs, in Battaramulla.",
      },
      {
        label: "System",
        text: "Attestation runs through the Electronic Document Attestation System (e-DAS).",
      },
      {
        label: "Fee",
        text: "Rs 800 for an examination certificate from the Department of Examinations. Other documents differ.",
      },
      PAY("Sri Lanka"),
    ],
    steps: [
      {
        step: "Get the right original",
        detail: "Some documents need another office's certification first.",
      },
      { step: "Ministry attestation", detail: "Consular Affairs Division, through e-DAS." },
      {
        step: "Embassy step",
        detail: "Depends on the country. We confirm which mission handles your file.",
      },
      { step: "Translation", detail: "Into the language the receiving office asks for." },
    ],
    mistakes: [
      "Asking for an apostille, which Sri Lanka does not issue.",
      "Taking an affidavit to the Ministry before the court certification it needs.",
      "Assuming two countries use the same embassy step.",
    ],
    sources: [
      {
        label: "Sri Lanka MFA: Consular Affairs Division",
        url: "https://mfa.gov.lk/consular-affairs-division-2/",
      },
      { label: "Sri Lanka MFA: examination certificates", url: "https://mfa.gov.lk/?p=39725" },
      {
        label: "Sri Lanka MFA: affidavits and powers of attorney",
        url: "https://mfa.gov.lk/en/?p=39781",
      },
    ],
    checked: CHECKED,
  },
];

export function getOriginPage(slug: string) {
  return ORIGIN_PAGES.find((p) => p.slug === slug);
}
