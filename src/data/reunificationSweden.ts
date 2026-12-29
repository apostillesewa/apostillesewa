// Sweden guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  partner: {
    label: "Swedish Migration Agency: live with a partner",
    url: "https://www.migrationsverket.se/en/you-want-to-apply/live-with-someone/live-with-a-partner-child-or-other-relative/live-with-a-partner.html",
  },
  maint: {
    label: "Swedish Migration Agency: maintenance requirement",
    url: "https://www.migrationsverket.se/en/word-explanations/maintenance-requirement-for-reference-persons.html",
  },
  nepal: {
    label: "Sweden in Nepal: residence permit biometrics",
    url: "https://www.swedenabroad.se/en/about-sweden-non-swedish-citizens/nepal/going-to-sweden/residence-permit/",
  },
  india: {
    label: "Embassy of Sweden New Delhi: contact and appointments",
    url: "https://www.swedenabroad.se/de/botschaften/india-new-delhi/contact/",
  },
  eu: {
    label: "EU Immigration Portal: family member in Sweden",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-sweden_en",
  },
  visit: {
    label: "Embassy checklist for Nepal: visiting family",
    url: "https://www.swedenabroad.se/globalassets/ambassader/indien-new-delhi/documents/sweden-visiting-family--friends-checklist---nepal.pdf",
  },
};

export const ALERT = {
  title: "Check age 21 and the two-year rule first",
  body: "Both partners must usually be over 21. A sponsor with a temporary permit must usually have held a permit in Sweden for two years before you apply. Stricter income rules apply from 1 October 2026.",
  source: S.partner,
};

export const PROCESS = [
  {
    step: "Check you both qualify",
    detail: "Age, the sponsor's permit, income and home.",
  },
  {
    step: "Collect certificates",
    detail: "Marriage registered in Nepal, and children's birth records.",
  },
  {
    step: "Translate",
    detail: "Swedish or English, by a certified translator.",
  },
  {
    step: "Apply online",
    detail: "From outside Sweden, and pay the fee.",
  },
  {
    step: "Sponsor answers",
    detail: "The questionnaire on income, housing and your relationship.",
  },
  {
    step: "Passport check and interview",
    detail: "With originals, at the Embassy of Sweden in New Delhi.",
  },
  {
    step: "Decision",
    detail: "Wait in Nepal. Travel after the permit is granted.",
  },
];

export const SPONSOR = [
  {
    text: "Status",
    detail: "Swedish or Nordic citizen, or a permit that allows family.",
  },
  {
    text: "Two years",
    detail: "Usually needed with a temporary permit.",
  },
  {
    text: "Income",
    detail: "SEK 13,408 a month left after tax and housing, for a couple.",
  },
  {
    text: "Home",
    detail:
      "A couple needs a kitchen or kitchenette and at least one room. More rooms with children; two may share.",
  },
  {
    text: "Rental contract or ownership papers",
    detail: "With rent, rooms, names and landlord's signature.",
  },
  {
    text: "Employment contract and payslips",
    detail: "Signed contract and payslips.",
  },
  {
    text: "Income and housing questionnaire",
    detail: "Form T104, in Swedish only, signed by the sponsor.",
  },
  {
    text: "Passport or ID copy",
    detail: "For the application.",
  },
];

export const APPLICANT = [
  {
    text: "Passport",
    detail: "Copies of personal pages, stamps and permits. Bring the original.",
  },
  {
    text: "Marriage certificate",
    detail: "Registered in your country.",
  },
  {
    text: "Unmarried certificate",
    detail: "For partners who live together without marriage.",
  },
  {
    text: "Shared address proof",
    detail: "Joint lease or bills, for partners.",
  },
  {
    text: "Children's papers",
    detail: "Birth record, custody and the other parent's consent.",
  },
  {
    text: "Family details",
    detail: "Form 239011.",
  },
  {
    text: "Fee",
    detail: "SEK 2,000 for adults, SEK 1,000 for children.",
  },
];

export const SOURCES = [S.partner, S.maint, S.eu];

export const CIVIL_STEPS = [
  {
    step: "Original certificate in Nepal",
    detail: "Names and dates must match the passports.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Useful attestation. The agency page does not list it as required.",
  },
  {
    step: "Certified translation",
    detail: "Into English or Swedish, with a copy of the Nepali original.",
  },
  {
    step: "Show originals",
    detail: "At the embassy interview.",
  },
];

export const CIVIL_SOURCE = [S.partner];

export const INCOME: [string, string][] = [
  ["2027 amounts", "Not yet shown on 29 December 2026. Check before you apply"],
  ["Left after tax and housing: couple", "SEK 13,408 a month (2026)"],
  ["Child 0 to 6", "SEK 4,337 more"],
  ["Child 7 to 10", "SEK 5,205 more"],
  ["Child 11 to 14", "SEK 6,074 more"],
  ["Child 15 or older", "SEK 6,941 more"],
  ["Fee, adult", "SEK 2,000"],
  ["Fee, child under 18", "SEK 1,000"],
  ["Waiting time", "75% of recent cases took up to 14 months"],
  ["Extra costs", "Translation and travel to New Delhi"],
];

export const INCOME_SOURCE = [S.maint, S.partner];

export const VISIT = [
  "A short visit of up to 90 days needs a Schengen visa.",
  "A visit visa is not a way to move: you normally apply for this permit from outside Sweden.",
  "The embassy has a Nepal checklist for visiting family.",
];

export const VISIT_SOURCE = [S.visit, S.partner];

export const OFFICIAL_FORMS = [
  {
    label: "Apply online: live with someone in Sweden",
    url: "https://www.migrationsverket.se/en/you-want-to-apply/live-with-someone.html",
  },
  {
    label: "Adult paper application, form 161011",
    url: "https://www.migrationsverket.se/download/18.2cd2e409193b84c506a2f9f4/1790849486423/161011_ans_bos_en.pdf",
  },
  {
    label: "Partner requirements",
    url: "https://www.migrationsverket.se/en/you-want-to-apply/live-with-someone/live-with-a-partner-child-or-other-relative/live-with-a-partner.html",
  },
  {
    label: "Visit visa checklist for Nepal (short stays only)",
    url: "https://www.swedenabroad.se/globalassets/ambassader/indien-new-delhi/documents/sweden-visiting-family--friends-checklist---nepal.pdf",
  },
];

export const VERIFY = [
  "Whether the two-year rule or an exemption applies to the sponsor.",
  "The income amounts on the day you apply.",
  "Whether your home meets the room standard.",
  "How to book the passport check in New Delhi.",
  "Whether any certificate needs extra attestation.",
];
