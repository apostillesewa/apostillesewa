import type { CountryCode } from "@/components/site/Flag";

export type Region =
  | "Gulf"
  | "Schengen"
  | "EU (non-Schengen)"
  | "Non-EU"
  | "Asia and Pacific"
  | "Latin America";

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
  detail:
    "Notary, board, university or Ministry of Education verification, depending on the document.",
};
const MOFA: RouteStep = {
  step: "Nepal MOFA attestation",
  detail: "Attestation by the Consular Services Department, Ministry of Foreign Affairs.",
};

export const GENERAL_STEPS: RouteStep[] = [
  PREPARE,
  MOFA,
  {
    step: "Destination mission",
    detail:
      "Where the file goes depends on the country and visa type. We confirm it before you pay.",
  },
  {
    step: "Return",
    detail: "You get a scan first, then collect the originals or receive them by courier.",
  },
];

export const COUNTRIES: Country[] = [
  {
    slug: "bosnia-and-herzegovina",
    code: "BA",
    name: "Bosnia and Herzegovina",
    region: "Non-EU",
    keywords: ["bosnia"],
    note: "Documents for Bosnia and Herzegovina visa and residence permit applications, through its Embassy in New Delhi. We confirm the route for your file.",
  },
  {
    slug: "serbia",
    code: "RS",
    name: "Serbia",
    region: "Non-EU",
    keywords: ["serbia"],
    note: "Documents for Serbia visa and residence permit applications, through the Embassy of Serbia in New Delhi. We confirm the route for your file.",
  },
  {
    slug: "mexico",
    code: "MX",
    name: "Mexico",
    region: "Latin America",
    keywords: ["mexico"],
    note: "Nepali documents for Mexico, legalised through the Embassy of Mexico in New Delhi.",
    steps: [
      PREPARE,
      MOFA,
      { step: "Embassy of Nepal, New Delhi", detail: "Attestation of the MOFA-attested original." },
      {
        step: "Embassy of Mexico, New Delhi",
        detail:
          "Legalisation, US$56. Needs the original, an authority letter from the owner and ID copies.",
      },
      { step: "Spanish translation", detail: "As the Mexican office that receives it requires." },
    ],
    source: {
      label: "Embassy of Mexico in India",
      url: "https://embamex.sre.gob.mx/india/en/consulares/servicios-consulares",
      checked: "December 2026",
    },
  },
  {
    slug: "uae",
    code: "AE",
    name: "UAE",
    region: "Gulf",
    featured: true,
    keywords: ["uae"],
    note: "Work, family, study and business documents. Nepal MOFA first, then one online UAE application.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Online UAE application",
        detail:
          "Applied on mofa.gov.ae with UAE Pass. It covers the UAE Embassy in Kathmandu and UAE MOFA.",
      },
      {
        step: "Original pickup and return",
        detail:
          "An approved provider collects the original. You receive the digital attestation by email and the original by courier.",
      },
    ],
    source: {
      label: "UAE Ministry of Foreign Affairs",
      url: "https://www.mofa.gov.ae/en/Missions/Kathmandu/Services/Services-for-Individuals/Attestation-Information",
      checked: "December 2026",
    },
  },
  {
    slug: "saudi-arabia",
    code: "SA",
    name: "Saudi Arabia",
    region: "Gulf",
    featured: true,
    keywords: ["saudi"],
    note: "Document attestation for Saudi work and family visas.",
  },
  {
    slug: "qatar",
    code: "QA",
    name: "Qatar",
    region: "Gulf",
    featured: true,
    keywords: ["qatar"],
    note: "Document attestation for Qatar work, family and study visas.",
  },
  {
    slug: "kuwait",
    code: "KW",
    name: "Kuwait",
    region: "Gulf",
    keywords: ["kuwait"],
    note: "Document attestation for Kuwait visa applications.",
  },
  {
    slug: "oman",
    code: "OM",
    name: "Oman",
    region: "Gulf",
    keywords: ["oman-"],
    note: "Attestation for Oman work and family visas. We confirm what your checklist asks for.",
  },
  {
    slug: "bahrain",
    code: "BH",
    name: "Bahrain",
    region: "Gulf",
    keywords: ["bahrain"],
    note: "Attestation for Bahrain work and family visas. We confirm what your checklist asks for.",
  },
  {
    slug: "poland",
    code: "PL",
    name: "Poland",
    region: "Schengen",
    featured: true,
    keywords: ["poland"],
    note: "Documents for Polish work permits, national visas and family permits, legalized in New Delhi.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Embassy of Poland, New Delhi",
        detail:
          "Wednesdays and Fridays, 9:30 to 12:00, with no appointment. Bring originals or official copies. The listed fee is INR 4,224 per document.",
      },
      {
        step: "Translation",
        detail:
          "Visa checklists ask for Polish or English. A family residence permit filed in Poland needs a sworn Polish translation.",
      },
    ],
    source: {
      label: "Poland in India: legalization",
      url: "https://www.gov.pl/web/india/legalisation",
      checked: "December 2026",
    },
  },
  {
    slug: "germany",
    code: "DE",
    name: "Germany",
    region: "Schengen",
    featured: true,
    keywords: ["german"],
    note: "Germany does not legalize Nepali documents. We help with attestation, translation and verification preparation.",
    steps: [
      {
        step: "Read your checklist",
        detail:
          "Your university, uni-assist or visa checklist says whether you need certified copies, translation or attestation.",
      },
      {
        step: "Attestation if asked",
        detail: "Ministry of Education and MOFA attestation only where your checklist asks for it.",
      },
      { step: "Translation", detail: "German or English translation of Nepali documents." },
      {
        step: "Verification on request",
        detail:
          "If a German authority asks, the embassy verifies documents. Applicants cannot order this themselves.",
      },
    ],
    source: {
      label: "German mission information sheet (2020)",
      url: "https://amman.diplo.de/resource/blob/2006282/41a975df4d2d7d3fcd13dbbaa1d75296/merkblatt-nepal-data.pdf",
      checked: "December 2026",
    },
  },
  {
    slug: "croatia",
    code: "HR",
    name: "Croatia",
    region: "Schengen",
    featured: true,
    keywords: ["croatia"],
    note: "Police clearance and documents for Croatian work permits.",
    steps: [
      PREPARE,
      MOFA,
      { step: "Embassy of Nepal, New Delhi", detail: "Attestation of the MOFA-attested original." },
      {
        step: "Croatian Embassy legalization",
        detail: "The police clearance is legalized by the Embassy of Croatia in New Delhi.",
      },
      {
        step: "Visa submission",
        detail: "The legalized police clearance goes with your work permit documents to VFS.",
      },
    ],
    source: {
      label: "VFS Nepal checklist for Croatian work permits",
      url: "https://www.vfsglobal.com/one-pager/croatia/nepal/english/pdf/work.pdf",
      checked: "December 2026",
    },
  },
  {
    slug: "malta",
    code: "MT",
    name: "Malta",
    region: "Schengen",
    featured: true,
    keywords: ["malta"],
    note: "Documents for Maltese work, study and family permits, legalized through New Delhi.",
    steps: [
      PREPARE,
      MOFA,
      { step: "Embassy of Nepal, New Delhi", detail: "Attestation of the MOFA-attested original." },
      {
        step: "High Commission of Malta, New Delhi",
        detail: "Counter-legalization. Ask for the fee and appointment method first.",
      },
      {
        step: "Translation if needed",
        detail:
          "Papers not in English or Maltese need translation. A translation made outside Malta or the EU must itself be legalized, so ask for ward certificates in English.",
      },
    ],
    source: {
      label: "Identità: recognition of foreign public documents",
      url: "https://identita.gov.mt/public-registry-sec-page-policy-for-the-recognition-of-foreign-public-documents/",
      checked: "December 2026",
    },
  },
  {
    slug: "portugal",
    code: "PT",
    name: "Portugal",
    region: "Schengen",
    featured: true,
    keywords: ["portugal"],
    note: "PCC and documents for Portuguese visas, legalized in New Delhi.",
    steps: [
      PREPARE,
      MOFA,
      { step: "Embassy of Nepal, New Delhi", detail: "Attestation of the MOFA-attested original." },
      {
        step: "Portuguese legalization (AIMA files)",
        detail:
          "Only for papers used with AIMA in Portugal: submitted at the VFS centre in New Delhi. A visa file from Nepal stops at the Nepal Embassy step.",
      },
      {
        step: "Visa submission",
        detail:
          "Documents must already be legalized when you apply. For visas, the police clearance is accepted for three months from its issue date.",
      },
    ],
    source: {
      label: "Embassy of Portugal in New Delhi",
      url: "https://novadeli.embaixadaportugal.mne.gov.pt/en/consular-section/frequently-asked-questions",
      checked: "December 2026",
    },
  },
  {
    slug: "cyprus",
    code: "CY",
    name: "Cyprus",
    region: "EU (non-Schengen)",
    keywords: ["cyprus"],
    note: "Documents for work and student permits.",
  },
  {
    slug: "austria",
    code: "AT",
    name: "Austria",
    region: "Schengen",
    keywords: ["austria"],
    note: "Degrees and other documents for Austrian study and residence permits, legalized at the Austrian Honorary Consulate in Kathmandu.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Book an appointment",
        detail:
          "One appointment per applicant. Documents are legalized by appointment at the Austrian Honorary Consulate in Kathmandu.",
      },
      {
        step: "Legalization and translation",
        detail:
          "Documents must be legalized. English documents are accepted; other languages need a certified translation.",
      },
    ],
    source: {
      label: "Austrian Embassy New Delhi, studying in Austria",
      url: "https://www.bmeia.gv.at/en/austrian-embassy-new-delhi/travels-to-austria/studying-in-austria",
      checked: "December 2026",
    },
  },
  {
    slug: "belgium",
    code: "BE",
    name: "Belgium",
    region: "Schengen",
    keywords: ["belgium"],
    note: "Nepali documents for Belgium are legalized in Kathmandu, after Nepal MOFA.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Honorary Consulate of Belgium, Kathmandu",
        detail:
          "Legalization of the MOFA-attested original. Contact the Consulate for its hours and fee. No trip to New Delhi for this stamp.",
      },
      {
        step: "Translation if asked",
        detail:
          "Check which language your commune, university or employer accepts. Visa filing is a separate step.",
      },
      {
        step: "Collect at the Consulate",
        detail:
          "In our experience, documents take about one week to reach the Consulate from New Delhi. Students whose visa is issued in New Delhi can also collect it here.",
      },
    ],
    source: {
      label: "Embassy of Belgium in India: legalisation of documents",
      url: "https://india.diplomatie.belgium.be/en/legalisation-documents",
      checked: "December 2026",
    },
  },
  {
    slug: "bulgaria",
    code: "BG",
    name: "Bulgaria",
    region: "Schengen",
    keywords: ["bulgaria", "bulgarian"],
    note: "PCC and SLC legalization for Bulgarian work visas. Bulgaria covers Nepal from New Delhi.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Embassy of Nepal, New Delhi",
        detail:
          "For certificates and other documents. A police clearance does not need it at present.",
      },
      {
        step: "Embassy of Bulgaria, New Delhi",
        detail:
          "The Embassy is responsible for Nepal. For a police clearance it asks for a signed and stamped letter from your Bulgarian employer.",
      },
      {
        step: "Bulgarian translation",
        detail: "Needed when the file goes to immigration for a work permit.",
      },
    ],
    source: {
      label: "Bulgarian Ministry of Foreign Affairs",
      url: "https://www.mfa.bg/en/embassyinfo/india",
      checked: "December 2026",
    },
  },
  {
    slug: "czech-republic",
    code: "CZ",
    name: "Czech Republic",
    region: "Schengen",
    keywords: ["czech"],
    note: "Superlegalization for Czech visa applications.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Embassy of the Czech Republic, New Delhi",
        detail: "Superlegalization. No Nepal Embassy stamp is needed.",
      },
    ],
  },
  {
    slug: "denmark",
    code: "DK",
    name: "Denmark",
    region: "Schengen",
    keywords: ["denmark"],
    note: "Divorce, marriage and other papers for Danish applications.",
    steps: [
      {
        step: "Get the court or civil record",
        detail: "For example the divorce decree from the court that issued it.",
      },
      MOFA,
      {
        step: "Email for an appointment",
        detail: "The Danish Embassy in New Delhi needs an appointment arranged by email.",
      },
      {
        step: "Embassy of Denmark, New Delhi",
        detail: "Legalization of the MOFA-attested original. No Nepal Embassy stamp is needed.",
      },
      { step: "Translation", detail: "Danish, English or German, including the stamps." },
    ],
    source: {
      label: "Danish Agency of Family Law",
      url: "https://familieretshuset.dk/familieretshuset/en/your-life-situation/international-marriages/you-are-both-eueea-citizens/documentation-requirements/",
      checked: "December 2026",
    },
  },
  {
    slug: "italy",
    code: "IT",
    name: "Italy",
    region: "Schengen",
    featured: true,
    keywords: ["italy"],
    note: "Legalization and Declaration of Value for study, scholarship and work.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Italian translation",
        detail:
          "Required for legalization. For a Declaration of Value, only if the Italian institution asks.",
      },
      {
        step: "Submission in Kathmandu",
        detail:
          "Legalization at the Honorary Consulate General of Italy. Declaration of Value through VFS Kathmandu.",
      },
    ],
    source: {
      label: "Consulate of Italy procedure",
      url: "https://conscalcutta.esteri.it/wp-content/uploads/2026/08/Legalization-procedure_Nepal.pdf",
      checked: "December 2026",
    },
  },
  {
    slug: "lithuania",
    code: "LT",
    name: "Lithuania",
    region: "Schengen",
    keywords: ["lithuania"],
    note: "PCC and document legalization for Lithuanian applications.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Embassy of Nepal, Berlin",
        detail: "The Nepali Embassy in Germany, which covers Lithuania.",
      },
      {
        step: "Lithuanian legalisation",
        detail: "Second legalisation by the Lithuanian Ministry of Foreign Affairs or mission.",
      },
      {
        step: "Translation if asked",
        detail: "Check which language your university or employer needs.",
      },
    ],
    source: {
      label: "Nepal MOFA: missions with concurrent accreditation",
      url: "https://mofa.gov.np/pages/concurrent-accreditation-20/",
      checked: "December 2026",
    },
  },
  {
    slug: "romania",
    code: "RO",
    name: "Romania",
    region: "Schengen",
    keywords: ["romania"],
    note: "Documents for Romanian work, study and family visas, legalized for use in Romania.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Embassy of Nepal, New Delhi",
        detail: "Attestation of the MOFA-attested original.",
      },
      {
        step: "Embassy of Romania, New Delhi",
        detail: "Legalization. Ask for the fee and how to book before you travel.",
      },
      {
        step: "Translation",
        detail:
          "A police clearance for a work visa can be in Romanian, English or French. For family files, ask IGI which translation it accepts.",
      },
    ],
    source: {
      label: "Romanian Immigration: long-stay visa for employment",
      url: "https://igi.mai.gov.ro/long-stay-visa-for-employment/",
      checked: "December 2026",
    },
  },
  {
    slug: "slovenia",
    code: "SI",
    name: "Slovenia",
    region: "Schengen",
    keywords: ["slovenia"],
    note: "PCC and passport copy legalization. Slovenia covers Nepal from New Delhi.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Embassy of Nepal, New Delhi",
        detail: "Counter-legalisation before the Slovenian Embassy.",
      },
      {
        step: "Embassy of Slovenia, New Delhi",
        detail: "The Embassy covers Nepal and sees visitors by confirmed appointment.",
      },
      {
        step: "Slovene translation",
        detail: "Ask the office that receives your file which translators it accepts.",
      },
    ],
    source: {
      label: "Embassy of Slovenia in New Delhi",
      url: "https://www.gov.si/en/representations/embassy-new-delhi/about-the-embassy-new-delhi/",
      checked: "December 2026",
    },
  },
  {
    slug: "spain",
    code: "ES",
    name: "Spain",
    region: "Schengen",
    keywords: ["spain"],
    note: "Document and PCC legalization through the Embassy of Spain, New Delhi.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Embassy of Spain, New Delhi",
        detail: "Legalization of the MOFA-attested original. No Nepal Embassy stamp is needed.",
      },
      {
        step: "Translation",
        detail:
          "English is accepted for the visa file. Offices inside Spain may ask for a sworn Spanish translation.",
      },
    ],
    source: {
      label: "Embassy of Spain in New Delhi: work and residence visa",
      url: "https://www.exteriores.gob.es/Embajadas/nuevadelhi/en/ServiciosConsulares/Documents/A%20WORK%20AND%20RESIDENCE%20PERMIT%20VISA%20NEW.pdf",
      checked: "December 2026",
    },
  },
  {
    slug: "estonia",
    code: "EE",
    name: "Estonia",
    region: "Schengen",
    keywords: ["estonia"],
    note: "Documents for Estonia visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "finland",
    code: "FI",
    name: "Finland",
    region: "Schengen",
    keywords: ["finland", "finnish"],
    note: "Documents for Finland visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "france",
    code: "FR",
    name: "France",
    region: "Schengen",
    keywords: ["france", "french"],
    note: "Documents for France visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "greece",
    code: "GR",
    name: "Greece",
    region: "Schengen",
    keywords: ["greece", "greek"],
    note: "Documents for Greece visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "hungary",
    code: "HU",
    name: "Hungary",
    region: "Schengen",
    keywords: ["hungary", "hungarian"],
    note: "Documents for Hungary visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "iceland",
    code: "IS",
    name: "Iceland",
    region: "Schengen",
    keywords: ["iceland"],
    note: "Documents for Iceland visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "latvia",
    code: "LV",
    name: "Latvia",
    region: "Schengen",
    keywords: ["latvia"],
    note: "Legalization of Nepali documents for Latvia.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Latvian legalization",
        detail:
          "A Latvian mission, for Nepal usually New Delhi, or the Latvian Foreign Ministry legalizes the document.",
      },
      {
        step: "Translation if asked",
        detail: "Check with your university or employer which language they need.",
      },
    ],
    source: {
      label: "Latvian university guidance on legalization",
      url: "https://www.lbtu.lv/en/legalisation-of-documents",
      checked: "December 2026",
    },
  },
  {
    slug: "liechtenstein",
    code: "LI",
    name: "Liechtenstein",
    region: "Schengen",
    keywords: ["liechtenstein"],
    note: "Documents for Liechtenstein visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "luxembourg",
    code: "LU",
    name: "Luxembourg",
    region: "Schengen",
    keywords: ["luxembourg"],
    note: "Documents for Luxembourg visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "netherlands",
    code: "NL",
    name: "Netherlands",
    region: "Schengen",
    keywords: ["netherlands", "dutch"],
    note: "Documents for Netherlands visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "norway",
    code: "NO",
    name: "Norway",
    region: "Schengen",
    keywords: ["norway", "norwegian"],
    note: "Documents for Norway visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "slovakia",
    code: "SK",
    name: "Slovakia",
    region: "Schengen",
    keywords: ["slovakia", "slovak"],
    note: "Superlegalization by the Slovak Embassy in New Delhi.",
    steps: [
      PREPARE,
      MOFA,
      {
        step: "Slovak Embassy superlegalization",
        detail:
          "The Embassy in New Delhi superlegalizes the document. This comes before any copy or translation.",
      },
      {
        step: "Official translation",
        detail: "Translation by an official translator, done after superlegalization.",
      },
    ],
    source: {
      label: "Embassy of Slovakia in New Delhi",
      url: "https://www.mzv.sk/zh/web/dilli-en/-visa-and-services/residence",
      checked: "December 2026",
    },
  },
  {
    slug: "sweden",
    code: "SE",
    name: "Sweden",
    region: "Schengen",
    keywords: ["sweden", "swedish"],
    note: "Documents for Sweden visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "switzerland",
    code: "CH",
    name: "Switzerland",
    region: "Schengen",
    keywords: ["switzerland", "swiss"],
    note: "Documents for Switzerland visa and residence permit applications. We confirm the route for your file.",
  },
  {
    slug: "ireland",
    code: "IE",
    name: "Ireland",
    region: "EU (non-Schengen)",
    keywords: ["ireland"],
    note: "Documents through the Embassy of Ireland, New Delhi.",
  },
  {
    slug: "moldova",
    code: "MD",
    name: "Moldova",
    region: "Non-EU",
    keywords: ["moldova"],
    note: "PCC and document legalization through the Embassy of Moldova, New Delhi.",
    steps: [
      PREPARE,
      {
        step: "Nepal legalization first",
        detail:
          "Nepal MOFA and/or the Embassy of Nepal in India legalizes the document. The original must be in English.",
      },
      {
        step: "Appointment in New Delhi",
        detail: "Email the Moldovan Embassy with a copy of the document to get an appointment.",
      },
      {
        step: "Embassy legalization",
        detail:
          "You attend, or a representative with a notarized power of attorney. A police clearance needs this for a long-stay (Type D) visa.",
      },
    ],
    source: {
      label: "Embassy of Moldova in India",
      url: "https://india.mfa.gov.md/en/content/legalizationattestation",
      checked: "December 2026",
    },
  },
  {
    slug: "north-macedonia",
    code: "MK",
    name: "North Macedonia",
    region: "Non-EU",
    keywords: ["macedonia"],
    note: "Documents for work and study visas, which Nepali applicants file in New Delhi. We confirm the document route for your file.",
  },
  {
    slug: "turkey",
    code: "TR",
    name: "Turkey",
    region: "Non-EU",
    keywords: ["turkey", "turkish"],
    note: "Documents for Turkish work permits. We confirm what your checklist asks for.",
  },
  {
    slug: "malaysia",
    code: "MY",
    name: "Malaysia",
    region: "Asia and Pacific",
    keywords: ["malaysia"],
    note: "Document attestation at the Embassy of Malaysia in Kathmandu. No trip to New Delhi needed.",
    steps: [
      {
        step: "Nepal MOFA or Notary attestation",
        detail:
          "The embassy accepts documents attested by Nepal MOFA or a Nepal Notary Public. Documents not in English need an English translation.",
      },
      {
        step: "Submit in person",
        detail:
          "You attend yourself with your citizenship card or passport, the original documents and one photocopy of each.",
      },
      { step: "Embassy fee", detail: "NPR 700 per document, paid to the Embassy." },
      {
        step: "Collect in person",
        detail: "The embassy's target is four working days. You attend again to collect.",
      },
    ],
    source: {
      label: "Embassy of Malaysia, Kathmandu: attestation checklist",
      url: "https://www.kln.gov.my/web/npl_kathmandu/other_information/-/asset_publisher/2TQe/content/checklist-for-issuance-of-attestation?inheritRedirect=false",
      checked: "December 2026",
    },
  },
  {
    slug: "japan",
    code: "JP",
    name: "Japan",
    region: "Asia and Pacific",
    keywords: ["japan"],
    note: "Documents and translation for Japanese study and work visas. We confirm what your checklist asks for.",
  },
  {
    slug: "south-korea",
    code: "KR",
    name: "South Korea",
    region: "Asia and Pacific",
    keywords: ["korea"],
    note: "Documents for South Korean study and work visas. We confirm what your checklist asks for.",
  },
  {
    slug: "australia",
    code: "AU",
    name: "Australia",
    region: "Asia and Pacific",
    keywords: ["australia"],
    note: "Documents and translation for Australian visa applications. We confirm what your checklist asks for.",
  },
  {
    slug: "mauritius",
    code: "MU",
    name: "Mauritius",
    region: "Asia and Pacific",
    keywords: ["mauritius"],
    note: "Documents for Mauritius work permits. We confirm what your checklist asks for.",
  },
  {
    slug: "united-kingdom",
    code: "GB",
    name: "United Kingdom",
    region: "Non-EU",
    keywords: ["uk-"],
    note: "Attestation and translation for UK visa applications.",
  },
];

export function getCountry(slug: string) {
  return COUNTRIES.find((c) => c.slug === slug);
}

/** "attestation" for Gulf countries, "legalization" elsewhere. */
export function processWord(c: Country) {
  return c.region === "Gulf" ? "attestation" : "legalization";
}
