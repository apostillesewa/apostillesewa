// Austria guide content. Sources are linked on the page.

export const CHECKED = "28 December 2026";

const S = {
  rates2027: {
    label: "Pension Insurance Institution: reference rates from 1 January 2027 (German)",
    url: "https://www.pv.at/cdscontent/load?contentid=10008.799943&version=1764661872",
  },
  family: {
    label: "migration.gv.at: family reunification",
    url: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/family-reunification/",
  },
  students: {
    label: "oesterreich.gv.at: family permit for students and others (German)",
    url: "https://www.oesterreich.gv.at/de/themen/menschen_aus_anderen_staaten/aufenthalt/3/2/1/1/Seite.120114",
  },
  apply: {
    label: "Austrian Embassy New Delhi: settlement and residence",
    url: "https://www.bmeia.gv.at/en/austrian-embassy-new-delhi/travels-to-austria/entry-and-residence/settlement-and-residence",
  },
  legal: {
    label: "Austrian Embassy New Delhi: legalization",
    url: "https://www.bmeia.gv.at/en/austrian-embassy-new-delhi/service-for-citizens/legalization",
  },
  wu: {
    label: "WU Vienna: legalizing documents from Nepal",
    url: "https://www.wu.ac.at/en/programs/application-and-admission/legalize/nepal",
  },
  form: {
    label: "Interior Ministry: official application forms",
    url: "https://www.bmi.gv.at/312_en/60a/start.html",
  },
  rent: {
    label: "City of Vienna: how income is calculated (German)",
    url: "https://www.wien.gv.at/zusammenleben/einwanderung-aufenthalt-gesicherter-lebensunterhalt",
  },
  eu: {
    label: "EU Immigration Portal: family member in Austria",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-austria_en",
  },
  missions: {
    label: "Austrian Embassy New Delhi: Honorary Consulate in Kathmandu",
    url: "https://www.bmeia.gv.at/en/austrian-embassy-new-delhi/about-us/other-austrian-representations",
  },
  vfs: {
    label: "VFS Global: Austria from Nepal",
    url: "https://visa.vfsglobal.com/one-pager/austria/nepal/english/",
  },
  visa: {
    label: "Austrian Embassy New Delhi: visa checklist for Nepal",
    url: "https://www.bmeia.gv.at/fileadmin/user_upload/Vertretungen/New_Delhi/Dokumente/Checklist_for_Visa_applicants_in_Nepal.pdf",
  },
};

export const ALERT = {
  title: "Most husbands and wives need German A1 before they apply",
  body: "Both husband and wife must be at least 21. Most family members need a German A1 certificate, less than one year old, with the first application. Children under 14 and families of EU Blue Card holders, very highly qualified workers and researchers are among the exceptions.",
  source: S.family,
};

export const PROCESS = [
  { step: "Check the sponsor's permit", detail: "It decides which permit the family gets." },
  { step: "Learn German A1", detail: "Where your case needs it." },
  { step: "Legalise the papers", detail: "Marriage or birth certificates and police certificate." },
  { step: "Apply in New Delhi", detail: "In person at the Austrian Embassy." },
  { step: "Visa D, then collect the card", detail: "Lodged at VFS in Kathmandu after approval." },
];

export const SPONSOR = [
  {
    text: "A residence permit that allows family",
    detail: "Such as Red-White-Red Card, EU Blue Card, Card plus, or a student residence permit.",
  },
  { text: "Enough income after rent and loans", detail: "See the monthly amounts below." },
  { text: "Proof of income", detail: "Such as payslips and the employment contract." },
  { text: "Suitable accommodation", detail: "Rental contract or other legal right to the home." },
  { text: "Health insurance for the family", detail: "Co-insurance is usual for some permits." },
  { text: "Copy of passport and residence permit" },
];

export const APPLICANT = [
  { text: "Application form and passport photo", detail: "35 x 45 mm. Sign at the Embassy." },
  { text: "Valid passport and copies" },
  { text: "Marriage or birth certificate", detail: "Legalised in Kathmandu. English is accepted." },
  { text: "Police certificate", detail: "Legalised, for the first application." },
  { text: "German A1 certificate", detail: "Unless an exception applies." },
  { text: "Application fee", detail: "218 euros." },
];

export const SOURCES = [S.family, S.eu, S.students, S.apply, S.form];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Names and dates matching the passports." },
  { step: "English version", detail: "Translate anything that is only in Nepali." },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  {
    step: "Austrian Consulate in Kathmandu",
    detail: "Legalisation, by appointment. 80 euros for each paper.",
  },
];

export const CIVIL_SOURCE = [S.missions, S.wu];

export const INCOME: [string, string][] = [
  ["Sponsor and spouse, from 1 January 2027", "2,132.24 euros a month (2,064.12 in 2026)"],
  ["Sponsor, spouse and one child, from 1 January 2027", "2,340.78 euros a month (2,266.00 in 2026)"],
  ["Sponsor, spouse and two children, from 1 January 2027", "2,549.32 euros a month (2,467.88 in 2026)"],
];

export const INCOME_SOURCE = [S.rates2027, S.family, S.rent];

export const VISIT = [
  "A short visit visa allows up to 90 days. It does not give residence or a right to work.",
  "Apply through VFS in Kathmandu with travel insurance of at least 30,000 euros.",
  "Send the sponsor's passport or permit copy, proof of home and proof of who pays.",
  "Add copies of marriage or birth certificates that show the relationship.",
  "Apply at least one month before travel. A visa can be refused.",
];

export const VISIT_SOURCE = [S.visa, S.vfs];

export const VERIFY = [
  "Which permit the sponsor holds, and whether a yearly quota applies to the family.",
  "Whether your case needs German A1.",
  "The consulate appointment date, and whether a translation needs its own stamp.",
  "The Visa D fee and photo size at VFS on the day you book.",
  "The income figures, which change every year.",
];
