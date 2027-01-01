// Content for /services/court-marriage-nepal, kept as data so country pages can reuse it.
// Legal points are general. Do not add fees or fixed timelines the desk has not confirmed.

export const CM_PATH = "/services/court-marriage-nepal";

export const CM_CHECK_MESSAGE =
  "Hi Apostille Sewa, I want a free eligibility and document check for court marriage in Nepal. My nationality: ___ Partner's nationality: ___ Country where we will use the certificate: ___ Planned arrival date: ___";

export const CM_QUOTE_MESSAGE =
  "Hi Apostille Sewa, please send a full package quote for court marriage in Nepal. Nationalities: ___ and ___ District (if known): ___ Destination country: ___ Legalisation needed: yes / not sure";

export const CM_WHO = [
  {
    title: "A foreigner marrying a Nepali",
    text: "The most common case. The marriage is registered at a District Court, not only at the ward office.",
  },
  {
    title: "Two foreigners",
    text: "Nationality, visa type and home-country rules decide a lot here. Send both passports first and our lawyer confirms whether the court can take your case.",
  },
  {
    title: "NRN and NRI applicants",
    text: "Non-resident Nepalis and Indian citizens have their own document questions, such as which citizenship or residence papers to use. Ask before you book flights.",
  },
];

export const CM_REQUIREMENTS = [
  "Both are at least 20 years old.",
  "Both consent freely, and neither has a marriage still in force.",
  "You are not within a relationship the law prohibits.",
  "At least one of you has lived in the court's district for 15 days or more before applying, with a recommendation from the local level.",
  "At least two witnesses with their identity documents.",
  "Both of you appear in person. Section 77 of the National Civil Code provides for registration by a man and a woman.",
];

export const CM_DOCUMENTS = [
  "Passport and valid Nepali visa (foreign partner)",
  "Embassy certificate of eligibility, no-objection letter or affidavit, as your embassy issues it",
  "Proof you are single: single-status certificate, or divorce decree or death certificate if married before",
  "Citizenship certificate and single-status recommendation (Nepali partner)",
  "Proof of 15 days' residence and local-level recommendation",
  "Passport-size photos and witnesses' identity documents",
  "Nepali or English translations where the court asks",
];

export const CM_STEPS = [
  {
    when: "Before you travel",
    name: "Free eligibility check",
    text: "Send passports and your marital history. We tell you what to obtain at home, what your embassy in Nepal issues, and what your destination will ask for later.",
  },
  {
    when: "Days 1 to 15",
    name: "Residence and documents",
    text: "Stay in one district, obtain the residence proof and local recommendation, get the embassy document and translations, and arrange two witnesses.",
  },
  {
    when: "After day 15",
    name: "District Court application",
    text: "Our lawyer files the application. Both of you attend with your witnesses. The court checks the file and decides.",
  },
  {
    when: "After approval",
    name: "Marriage certificate",
    text: "Collect the certificate and check every name, date and passport number. Ask for the extra copies you need, and complete ward registration where required.",
  },
  {
    when: "Then",
    name: "MOFA attestation",
    text: "Where your destination requires it, the certificate and translation go to Nepal's Ministry of Foreign Affairs.",
  },
  {
    when: "Last",
    name: "Embassy legalisation or translation for your destination",
    text: "Some countries require their embassy to legalise the certificate. Others accept it with a certified translation. We confirm which before you pay for a stamp.",
  },
];

export const CM_INCLUDED = [
  "Eligibility and document check",
  "Residence and recommendation coordination",
  "Court work by a lawyer registered with the Nepal Bar Council",
  "Translation",
  "MOFA attestation and embassy legalisation, where needed",
  "Scans before originals, and courier abroad",
];

export const CM_FAQ = [
  {
    q: "How long do we need to stay in Nepal?",
    a: "Plan on more than 15 days. The 15 days of residence come before the application, and the court, translations, attestation and any embassy step take additional time. We give a plan after seeing your papers.",
  },
  {
    q: "Is a Nepali marriage certificate enough to use abroad?",
    a: "Not always. Nepal is not a party to the Apostille Convention, so many countries ask for MOFA attestation and then their embassy's legalisation. Some, including the United States for immigration filings, work from the certificate and a certified English translation.",
  },
  {
    q: "Does the marriage give my spouse a visa?",
    a: "No. A marriage certificate is one document in a visa application. The destination country decides the visa, and a Nepali marriage visa is a separate application to the Department of Immigration.",
  },
  {
    q: "Can one of us apply while the other is abroad?",
    a: "Plan for both of you to be present for the court process.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on nationalities, district, translations and the destination. We give a written quote split into stages: eligibility and documents, court registration, then attestation and legalisation.",
  },
  {
    q: "Can you guarantee the court or embassy will approve?",
    a: "No. The court and the embassy make their own decisions. We check your file so that avoidable problems are fixed early.",
  },
];
