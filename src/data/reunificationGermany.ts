// Germany guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  spouse: {
    label: "German Embassy Kathmandu: family reunion for spouses",
    url: "https://kathmandu.diplo.de/np-en/service/01-visaeinreise/2225298-2225298",
  },
  minor: {
    label: "German Embassy Kathmandu: family reunion for minors",
    url: "https://kathmandu.diplo.de/np-en/service/01-visaeinreise/2814400-2814400",
  },
  nat: {
    label: "German Embassy Kathmandu: national visa",
    url: "https://kathmandu.diplo.de/np-en/service/01-visaeinreise/1672490-1672490",
  },
  ver: {
    label: "German Embassy Kathmandu: document verification",
    url: "https://kathmandu.diplo.de/np-de/service/2313888-2313888",
  },
  sch: {
    label: "German Embassy Kathmandu: Schengen visa",
    url: "https://kathmandu.diplo.de/np-en/service/01-visaeinreise/1672492-1672492",
  },
  eu: {
    label: "EU Immigration Portal: family member in Germany",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-germany_en",
  },
  bamf: {
    label: "BAMF: basic German for spouses",
    url: "https://www.bamf.de/SharedDocs/Anlagen/DE/MigrationAufenthalt/Ehegattennachzug/ehegattennachzug-en.pdf?__blob=publicationFile&v=7",
  },
  skill: {
    label: "Make it in Germany: Skilled Immigration Act",
    url: "https://www.make-it-in-germany.com/en/visa-recognition/skilled-immigration-act",
  },
};

export const ALERT = {
  title: "Germany does not legalise Nepali documents",
  body: "The German Embassy in Kathmandu has stopped legalisation. A German office can ask the Embassy to verify your documents, and only that office can order it. Do not pay anyone for a German embassy stamp.",
  source: S.ver,
};

export const PROCESS = [
  {
    step: "Check the sponsor's permit",
    detail: "It decides the language, home and income rules.",
  },
  {
    step: "Pass German A1",
    detail: "Husbands and wives, unless an exemption applies.",
  },
  {
    step: "Prepare and translate papers",
    detail: "German or English, with copies.",
  },
  {
    step: "Join the waiting list",
    detail: "The Embassy gives appointments in order.",
  },
  {
    step: "Submit at the Embassy",
    detail: "In person, with the VIDEX form and the fee.",
  },
  {
    step: "Germany checks the file",
    detail: "At least about 3 months, plus any verification.",
  },
  {
    step: "Travel and register",
    detail: "Register your address and apply for the residence permit.",
  },
];

export const SPONSOR = [
  {
    text: "Residence permit or citizenship",
    detail: "A copy of the permit and of the passport.",
  },
  {
    text: "Enough income",
    detail: "The family must live without public funds. Rules are easier for some.",
  },
  {
    text: "Suitable home",
    detail: "Rental contract. Not required for Blue Card holders and certain skilled workers.",
  },
  {
    text: "Residence registration",
    detail: "Meldebescheinigung, not older than 6 months.",
  },
  {
    text: "Employment contract",
    detail: "Mandatory if the sponsor is a citizen of another EU country.",
  },
];

export const APPLICANT = [
  {
    text: "German A1 certificate",
    detail: "For a husband or wife. Hand it in with the application.",
  },
  {
    text: "Passport and photo",
    detail: "Valid 1 more year, 2 blank pages, issued within 10 years.",
  },
  {
    text: "Citizenship, birth and school certificates",
    detail: "With the date of birth. Translate Nepali parts.",
  },
  {
    text: "Marriage certificate",
    detail: "Apostille only if the marriage was outside Nepal and Germany.",
  },
  {
    text: "Health insurance",
    detail: "At least the first 3 months in Germany.",
  },
  {
    text: "VIDEX application form",
    detail: "Filled online, printed and signed.",
  },
  {
    text: "Visa fee",
    detail: "75 euros for an adult, in Nepali rupees, cash.",
  },
];

export const SOURCES = [S.spouse, S.minor, S.eu, S.skill];

export const CIVIL_STEPS = [
  {
    step: "Original record in Nepal",
    detail: "Full, clear certificates with matching names.",
  },
  {
    step: "Certified translation",
    detail: "German or English, for documents or stamps in Nepali.",
  },
  {
    step: "Embassy appointment",
    detail: "Hand in one set with one copy, and show the originals.",
  },
  {
    step: "Verification, if requested",
    detail: "A German office asks the Embassy. About 3 to 6 months.",
  },
];

export const CIVIL_SOURCE = [S.ver, S.spouse];

export const INCOME: [string, string][] = [
  ["Visa fee, adult", "75 euros"],
  ["Visa fee, child", "37.50 euros. Free under 6"],
  ["Husband or wife of a German or EU citizen", "No visa fee"],
  [
    "Document verification",
    "Paid to the Embassy when a German office asks: NPR 32,000 inside Kathmandu Valley, NPR 70,000 outside, NPR 110,000 for two or more districts outside",
  ],
  ["German A1 exam and translation", "Paid to the institute and translator"],
];

export const INCOME_SOURCE = [S.nat, S.minor, S.ver];

export const VISIT = [
  "For a short visit, join the German Embassy's waiting list for a Schengen visa, at the earliest 3 months before travel.",
  "The person in Germany can give a formal obligation letter (Verpflichtungserklärung) from the local foreigners authority.",
  "The Embassy does not work with agencies or brokers. Appointments are free.",
  "A visa can be refused. Do not buy a non-refundable ticket first.",
];

export const VISIT_SOURCE = [S.sch];

export const OFFICIAL_FORMS = [
  {
    label: "VIDEX long-stay application form (choose English at the top)",
    url: "https://videx.diplo.de/videx/visum-erfassung/de/videx-langfristiger-aufenthalt",
  },
  {
    label: "Embassy checklist: spouse reunion (PDF, 2020)",
    url: "https://kathmandu.diplo.de/resource/blob/2417760/bee0707d32b4812106468a294fc72444/family-reunion-spouse-data.pdf",
  },
  {
    label: "Embassy page: children joining parents",
    url: "https://kathmandu.diplo.de/np-en/service/01-visaeinreise/2814400-2814400",
  },
  {
    label: "Consular Services Portal (online applications)",
    url: "https://digital.diplo.de/visa",
  },
];

export const VERIFY = [
  "Which exemptions apply, from the sponsor's permit type.",
  "The current Embassy checklist and waiting list before you pay for exams or translations.",
  "Whether your visa type can be filed online in the Consular Services Portal.",
  "The income and housing level with the foreigners authority in the sponsor's city.",
  "Whether a German office will ask for verification, which adds months.",
];
