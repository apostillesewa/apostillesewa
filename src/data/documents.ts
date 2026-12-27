// Content for /documents/{slug}. Each country route matches what the site says elsewhere
// or what Apostille Sewa has confirmed. Recheck every six months.

export type DocumentPage = {
  slug: string;
  name: string;
  h1: string;
  metaTitle: string;
  description: string;
  answer: string;
  checked: string;
  nepalSteps: { step: string; detail: string }[];
  checks: string[];
  countries: { slug: string; name: string; route: string }[];
  origins: { country: string; route: string; notFor?: string }[];
  mistakes: string[];
  sources: { label: string; url: string }[];
  guides: string[];
};

const HAGUE = {
  label: "Netherlands treaty database: Apostille Convention",
  url: "https://treatydatabase.overheid.nl/en/Verdrag/Details/009051_db.html",
};

type Route = DocumentPage["countries"][number];

const c = (slug: string, name: string, route: string): Route => ({ slug, name, route });

/** Routes shared by civil, education, private and company papers issued in Nepal. */
const GENERAL_ROUTES: Route[] = [
  c("bulgaria", "Bulgaria", "MOFA, then the Bulgarian Embassy in New Delhi."),
  c("croatia", "Croatia", "MOFA, Nepal Embassy in New Delhi, then Croatian legalisation."),
  c(
    "denmark",
    "Denmark",
    "MOFA, then the Danish Embassy in New Delhi, by email appointment. No Nepal Embassy stamp.",
  ),
  c(
    "germany",
    "Germany",
    "Germany does not legalise Nepali documents. A German authority may ask the Embassy to verify them.",
  ),
  c(
    "italy",
    "Italy",
    "MOFA, Italian translation, then legalisation at the Honorary Consulate General of Italy in Kathmandu.",
  ),
  c("lithuania", "Lithuania", "MOFA, Nepal Embassy in Berlin, then Lithuanian legalisation."),
  c("malta", "Malta", "MOFA, Nepal Embassy in New Delhi, then the High Commission of Malta."),
  c("poland", "Poland", "MOFA, then the Polish Embassy in New Delhi."),
  c(
    "portugal",
    "Portugal",
    "For a visa from Nepal: MOFA, then Nepal Embassy in New Delhi. For AIMA in Portugal: also Portuguese legalisation through VFS New Delhi.",
  ),
  c(
    "romania",
    "Romania",
    "MOFA, then the Romanian Embassy in New Delhi. Ask whether it needs the Nepal Embassy stamp first.",
  ),
  c(
    "slovenia",
    "Slovenia",
    "MOFA, Nepal Embassy in New Delhi, then the Slovenian Embassy in New Delhi.",
  ),
  c("spain", "Spain", "MOFA, then the Spanish Embassy in New Delhi. No Nepal Embassy stamp."),
];

const EDUCATION_ROUTES: Route[] = [
  c(
    "austria",
    "Austria",
    "MOFA, then the Austrian Embassy in New Delhi, with certified German translation.",
  ),
  ...GENERAL_ROUTES.map((r) =>
    r.slug === "italy"
      ? { ...r, route: `${r.route} A Declaration of Value only if the institution asks.` }
      : r,
  ),
  c(
    "latvia",
    "Latvia",
    "MOFA, then legalisation by a Latvian mission or the Latvian Foreign Ministry.",
  ),
  c(
    "slovakia",
    "Slovakia",
    "MOFA, superlegalisation at the Slovak Embassy in New Delhi, then official translation.",
  ),
].sort((a, b) => a.name.localeCompare(b.name));

const ORIGINS: DocumentPage["origins"] = [
  { country: "India", route: "MEA apostille.", notFor: "Germany" },
  {
    country: "Pakistan",
    route: "Apostille.",
    notFor: "Austria, Czechia, Denmark, Finland, Germany, Greece, Netherlands, Poland",
  },
  {
    country: "Bangladesh",
    route: "e-Apostille from the Ministry of Foreign Affairs.",
    notFor:
      "Austria, Belgium, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Lithuania, Netherlands",
  },
  {
    country: "Sri Lanka",
    route: "No apostille. Ask us for the embassy chain for your country.",
  },
];

export const DOCUMENT_PAGES: DocumentPage[] = [
  {
    slug: "police-clearance-certificate",
    name: "Police clearance certificate",
    h1: "Nepal police clearance certificate for Europe",
    metaTitle: "Nepal Police Clearance Certificate for Europe",
    description:
      "Get your Nepal police clearance online, attest it at MOFA and follow the right embassy route for your European country. Free photo check on WhatsApp.",
    answer:
      "Apply online with Nepal Police, attest the certificate at MOFA, then follow the route of the country that will receive it. That last part differs from country to country.",
    checked: "27 December 2026",
    nepalSteps: [
      {
        step: "Apply online with Nepal Police",
        detail:
          "Use opcr.nepalpolice.gov.np or the Nagarik App. Keep your citizenship certificate, passport and photo ready. Nepal Police charges no fee for the online application.",
      },
      {
        step: "Check every detail",
        detail: "Name, parents' names, date of birth and passport number must match your passport.",
      },
      {
        step: "Attest at MOFA",
        detail:
          "Department of Consular Services, Ministry of Foreign Affairs. The government fee is about NPR 500 per document.",
      },
      {
        step: "Follow your country's route",
        detail: "See the table below. Translate only into the language your office asks for.",
      },
    ],
    checks: [
      "Which country will receive it.",
      "Whether your visa or employer checklist asks for legalisation.",
      "How old the certificate may be on the day you submit.",
      "Which language the translation must be in.",
    ],
    countries: [
      {
        slug: "bulgaria",
        name: "Bulgaria",
        route: "MOFA, then the Bulgarian Embassy in New Delhi.",
      },
      {
        slug: "croatia",
        name: "Croatia",
        route:
          "MOFA, Nepal Embassy in New Delhi, then Croatian legalisation, submitted through VFS in Kathmandu.",
      },
      {
        slug: "denmark",
        name: "Denmark",
        route:
          "MOFA, then the Danish Embassy in New Delhi, by email appointment. No Nepal Embassy stamp.",
      },
      {
        slug: "germany",
        name: "Germany",
        route:
          "Germany does not legalise Nepali documents. A German authority may ask the Embassy to verify it.",
      },
      {
        slug: "italy",
        name: "Italy",
        route:
          "MOFA, Italian translation, then legalisation at the Honorary Consulate General of Italy in Kathmandu.",
      },
      {
        slug: "lithuania",
        name: "Lithuania",
        route: "MOFA, Nepal Embassy in Berlin, then Lithuanian legalisation.",
      },
      {
        slug: "malta",
        name: "Malta",
        route: "MOFA, Nepal Embassy in New Delhi, then the High Commission of Malta.",
      },
      { slug: "poland", name: "Poland", route: "MOFA, then the Polish Embassy in New Delhi." },
      {
        slug: "portugal",
        name: "Portugal",
        route:
          "Visa applied from Nepal: MOFA, then Nepal Embassy in New Delhi. For AIMA in Portugal: also Portuguese legalisation through VFS New Delhi. Under three months old for a visa.",
      },
      {
        slug: "romania",
        name: "Romania",
        route:
          "MOFA, then the Romanian Embassy in New Delhi. Ask whether it needs the Nepal Embassy stamp first.",
      },
      {
        slug: "slovenia",
        name: "Slovenia",
        route: "MOFA, Nepal Embassy in New Delhi, then the Slovenian Embassy in New Delhi.",
      },
      {
        slug: "spain",
        name: "Spain",
        route: "MOFA, then the Spanish Embassy in New Delhi. No Nepal Embassy stamp.",
      },
    ],
    origins: ORIGINS,
    mistakes: [
      "Ordering the certificate too early, so it expires before the appointment.",
      "A name or date of birth that does not match the passport.",
      "Copying another country's route.",
      "Translating before the stamps are complete, when the office wants the stamps translated too.",
    ],
    sources: [
      { label: "Nepal Police online clearance", url: "https://opcr.nepalpolice.gov.np" },
      {
        label: "Nepal consular services: fees and questions",
        url: "https://nepalconsular.gov.np/pages/frequently-asked-questions--faqs-/",
      },
      HAGUE,
    ],
    guides: [
      "spain-pcc-legalization-nepal-bangladesh-expats",
      "pcc-slc-legalization-bulgarian-embassy-delhi-nepal",
      "portugal-pcc-legalization-nepal-aima-vfs-guide",
    ],
  },
  {
    slug: "marriage-and-divorce-certificate",
    name: "Marriage and divorce certificate",
    h1: "Nepal marriage and divorce certificates for Europe",
    metaTitle: "Nepal Marriage and Divorce Certificate for Europe",
    description:
      "Prepare a Nepali marriage registration, divorce decree or single status certificate for Europe: issue, verification, MOFA and embassy route.",
    answer:
      "Get the certificate from the office that made the record (ward office or court), attest it at MOFA, then follow the route of the country that will receive it.",
    checked: "27 December 2026",
    nepalSteps: [
      {
        step: "Get the right original",
        detail:
          "Marriage registration or single status certificate from the ward office. For a divorce, the decree from the court that decided it.",
      },
      {
        step: "Check names and dates",
        detail:
          "Both names, dates of birth and the marriage date must match the passports. Ask for dates in AD as well as BS.",
      },
      {
        step: "Get local verification if needed",
        detail:
          "Some ward certificates need municipality verification before MOFA will accept them.",
      },
      {
        step: "Translate if needed",
        detail: "A Nepali-only certificate or court decree needs an accepted translation.",
      },
      {
        step: "Attest at MOFA",
        detail:
          "Department of Consular Services, Ministry of Foreign Affairs. The government fee is about NPR 500 per document.",
      },
      {
        step: "Follow your country's route",
        detail: "See the table below. Translate only into the language your office asks for.",
      },
    ],
    checks: [
      "Which country will receive it, and for which application.",
      "Whether it asks for a single status certificate too.",
      "How recently the certificate must have been issued.",
      "Which translator the office accepts.",
    ],
    countries: GENERAL_ROUTES,
    origins: ORIGINS,
    mistakes: [
      "Names and dates that differ from the passport.",
      "Sending a ward certificate to MOFA without a verification it needs.",
      "Using an old single status certificate.",
      "Translating the certificate but not its seals and notes.",
    ],
    sources: [
      {
        label: "Nepal consular services: fees and questions",
        url: "https://nepalconsular.gov.np/pages/frequently-asked-questions--faqs-/",
      },
      { label: "Nepal online attestation", url: "https://doc.nepalconsular.gov.np/" },
      HAGUE,
    ],
    guides: [
      "spouse-visa-marriage-single-status-legalization-nepal",
      "translating-civil-documents-nepal-birth-marriage-relation-certificates",
    ],
  },
  {
    slug: "birth-certificate",
    name: "Birth certificate",
    h1: "Nepal birth certificate for Europe",
    metaTitle: "Nepal Birth Certificate Attestation for Europe",
    description:
      "Prepare a Nepali birth certificate for a European visa or residence file: ward record, translation, MOFA attestation and embassy route.",
    answer:
      "Start with the birth registration certificate from your ward office, check it against the passport, attest it at MOFA, then follow your destination country's route.",
    checked: "27 December 2026",
    nepalSteps: [
      {
        step: "Get the birth registration certificate",
        detail:
          "From the ward office. If the birth was never registered, register it first. Late registration may need more evidence.",
      },
      {
        step: "Check every detail",
        detail:
          "Child's name, parents' names, date and place of birth must match the passport and other records.",
      },
      {
        step: "Correct mistakes first",
        detail:
          "Ask the ward office to correct the record before any stamp. Corrections can take longer than a new certificate.",
      },
      {
        step: "Translate if needed",
        detail: "A Nepali-only certificate needs an accepted translation.",
      },
      {
        step: "Attest at MOFA",
        detail:
          "Department of Consular Services, Ministry of Foreign Affairs. The government fee is about NPR 500 per document.",
      },
      {
        step: "Follow your country's route",
        detail: "See the table below. Translate only into the language your office asks for.",
      },
    ],
    checks: [
      "Which country will receive it.",
      "Whether it also asks for a relationship certificate.",
      "Whether a child travelling with one parent needs the other parent's consent.",
      "How recently the certificate must have been issued.",
    ],
    countries: GENERAL_ROUTES,
    origins: ORIGINS,
    mistakes: [
      "Names and dates that differ from the passport.",
      "Parents' names spelled differently from their passports.",
      "Getting stamps before correcting an error.",
      "Converting BS dates to AD wrongly in the translation.",
    ],
    sources: [
      {
        label: "Nepal consular services: fees and questions",
        url: "https://nepalconsular.gov.np/pages/frequently-asked-questions--faqs-/",
      },
      { label: "Nepal online attestation", url: "https://doc.nepalconsular.gov.np/" },
      HAGUE,
    ],
    guides: ["translating-civil-documents-nepal-birth-marriage-relation-certificates"],
  },
  {
    slug: "education-certificates",
    name: "Degree and school certificates",
    h1: "Nepali degrees and school certificates for Europe",
    metaTitle: "Nepal Degree and Transcript Attestation for Europe",
    description:
      "Prepare Nepali degrees, transcripts and school certificates for European study or work: verification, MOFA and embassy route. Free photo check.",
    answer:
      "Read your admission or employer letter first. Then verify the certificate where required, attest it at MOFA and follow that country's route.",
    checked: "27 December 2026",
    nepalSteps: [
      {
        step: "Collect the originals",
        detail: "Certificate and transcript, and character or migration certificates if asked.",
      },
      {
        step: "Verify at the source",
        detail: "Your board or university first, then the Ministry of Education where required.",
      },
      {
        step: "Do not laminate",
        detail: "Keep originals clean and unlaminated so they can be stamped.",
      },
      {
        step: "Attest at MOFA",
        detail:
          "Department of Consular Services, Ministry of Foreign Affairs. The government fee is about NPR 500 per document.",
      },
      {
        step: "Follow your country's route",
        detail: "See the table below. Translate only into the language your office asks for.",
      },
    ],
    checks: [
      "Which documents the university or employer lists.",
      "Whether it wants legalisation, verification or a credential assessment.",
      "Whether translation comes before or after legalisation.",
      "The admission, job and visa deadlines.",
    ],
    countries: EDUCATION_ROUTES,
    origins: ORIGINS,
    mistakes: [
      "Names and dates that differ from the passport.",
      "Sending only a transcript when the degree certificate was asked for.",
      "Going to MOFA before the source verification.",
      "Assuming two countries accept the same chain.",
    ],
    sources: [
      {
        label: "Nepal consular services: fees and questions",
        url: "https://nepalconsular.gov.np/pages/frequently-asked-questions--faqs-/",
      },
      { label: "Nepal online attestation", url: "https://doc.nepalconsular.gov.np/" },
      HAGUE,
    ],
    guides: [
      "legalize-nepal-degree-for-european-universities",
      "malaysia-degree-legalization-nepal-europe-guide",
    ],
  },
  {
    slug: "power-of-attorney-and-affidavit",
    name: "Power of attorney and affidavit",
    h1: "Power of attorney and affidavits from Nepal for Europe",
    metaTitle: "Nepal Power of Attorney and Affidavit for Europe",
    description:
      "Sign a power of attorney or affidavit in Nepal for use in Europe: draft, notary, MOFA attestation and embassy route. Free check on WhatsApp.",
    answer:
      "For use in Europe, sign before a Nepali notary, attest at MOFA and follow the destination country's route. A paper for use in Nepal, signed abroad, follows a different process.",
    checked: "27 December 2026",
    nepalSteps: [
      {
        step: "Get the wording first",
        detail:
          "Ask the office, bank or lawyer in Europe for the text or the points it must contain.",
      },
      {
        step: "Sign before a notary",
        detail:
          "The person giving the authority signs in front of a notary public in Nepal, with ID.",
      },
      { step: "Translate if needed", detail: "Into the language the receiving office asks for." },
      {
        step: "Attest at MOFA",
        detail:
          "Department of Consular Services, Ministry of Foreign Affairs. The government fee is about NPR 500 per document.",
      },
      {
        step: "Follow your country's route",
        detail: "See the table below. Translate only into the language your office asks for.",
      },
    ],
    checks: [
      "Who will receive it and what it must allow.",
      "Whether a notary alone is enough or legalisation is needed.",
      "Whether it must state an end date.",
      "If it is for property or a court case in Nepal, use the NRN Desk route instead.",
    ],
    countries: GENERAL_ROUTES,
    origins: ORIGINS,
    mistakes: [
      "Signing before the wording is approved.",
      "A template that does not say exactly what the representative may do.",
      "Names or passport numbers that do not match.",
      "Using the Europe route for a paper meant for Nepal.",
    ],
    sources: [
      {
        label: "Nepal consular services: fees and questions",
        url: "https://nepalconsular.gov.np/pages/frequently-asked-questions--faqs-/",
      },
      { label: "Nepal online attestation", url: "https://doc.nepalconsular.gov.np/" },
      HAGUE,
    ],
    guides: ["power-of-attorney-nepal-land-property-sale-guide"],
  },
  {
    slug: "commercial-documents",
    name: "Company and commercial documents",
    h1: "Nepali company and commercial documents for Europe",
    metaTitle: "Nepal Commercial Document Legalization for Europe",
    description:
      "Legalise Nepali company papers, board resolutions, certificates of origin and invoices for Europe: OCR or chamber, MOFA and embassy route.",
    answer:
      "Have the paper certified by the body that governs it, attest it at MOFA, then follow the route of the country that will receive it.",
    checked: "27 December 2026",
    nepalSteps: [
      {
        step: "Certify at the source",
        detail:
          "Company papers: the Office of the Company Registrar. Trade papers: a recognised chamber such as the Nepal Chamber of Commerce or FNCCI.",
      },
      {
        step: "Add ministry verification if needed",
        detail: "Some papers also need the supervising department before MOFA.",
      },
      {
        step: "Prepare the authority",
        detail: "A board resolution or authorisation letter for the person filing.",
      },
      {
        step: "Translate if needed",
        detail: "Company names must be spelled the same in every paper.",
      },
      {
        step: "Attest at MOFA",
        detail:
          "Department of Consular Services, Ministry of Foreign Affairs. The government fee is about NPR 500 per document.",
      },
      {
        step: "Follow your country's route",
        detail: "See the table below. Translate only into the language your office asks for.",
      },
    ],
    checks: [
      "Which papers the buyer, bank or authority has asked for.",
      "Whether it wants legalisation or only a chamber certificate.",
      "How recent the registry and tax papers must be.",
      "The tender, shipment or registration deadline.",
    ],
    countries: GENERAL_ROUTES,
    origins: ORIGINS,
    mistakes: [
      "Legalising an outdated registration or tax paper.",
      "Company name spelled differently across papers.",
      "No authority letter for the person filing.",
      "Legalising papers the other side did not ask for.",
    ],
    sources: [
      {
        label: "Nepal consular services: fees and questions",
        url: "https://nepalconsular.gov.np/pages/frequently-asked-questions--faqs-/",
      },
      { label: "Nepal online attestation", url: "https://doc.nepalconsular.gov.np/" },
      HAGUE,
    ],
    guides: ["corporate-commercial-document-legalization-nepal"],
  },
];

export function getDocumentPage(slug: string) {
  return DOCUMENT_PAGES.find((d) => d.slug === slug);
}
