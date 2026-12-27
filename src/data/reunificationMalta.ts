// Malta family reunification guide. State only what a source below says, and update CHECKED when you re-verify.

export const CHECKED = "27 December 2026";

const S = {
  eu: {
    label: "EU Immigration Portal: family member in Malta",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-malta_en",
  },
  law: {
    label: "S.L. 217.06 Family Reunification Regulations",
    url: "https://legislation.mt/eli/sl/217.6/eng",
  },
  identita: {
    label: "Identità Form G.01 and checklist",
    url: "https://identita.gov.mt/wp-content/uploads/2024/10/FORM-G.01.pdf",
  },
  docs: {
    label: "Identità policy on foreign public documents",
    url: "https://identita.gov.mt/public-registry-sec-page-policy-for-the-recognition-of-foreign-public-documents/",
  },
  policy: {
    label: "Identità Family Members Policy",
    url: "https://identita.gov.mt/expatriates-unit-main-page/noneu-nationals/non-employment-permits/family-members-policy/",
  },
  vfs: {
    label: "VFS Nepal: Malta family reunification (extended service)",
    url: "https://www.vfsglobal.com/one-pager/malta-extended-services/nepal/english/",
  },
  vfsChecklist: {
    label: "VFS Nepal: family reunification checklist",
    url: "https://www.vfsglobal.com/one-pager/malta/nepal/english/pdf/MALTA-FAMILY-REUNIFICATION-VISA-CHECKLIST.pdf",
  },
  cvu: {
    label: "Identità family reunification visa checklist, v2.2",
    url: "https://identita.gov.mt/wp-content/uploads/2026/04/08.-List-of-Requirements-Family-reunification.pdf",
  },
  visaFaq: {
    label: "Identità visa FAQ",
    url: "https://identita.gov.mt/frequently-asked-questions/visa/",
  },
  vfsEu: {
    label: "VFS Nepal: family member of EU/EEA checklist",
    url: "https://www.vfsglobal.com/one-pager/malta/nepal/english/pdf/Family%20memeber%20EU%20-%20EEA%20Checklist.pdf",
  },
  gov: {
    label: "servizz.gov.mt: family members of EU/EEA/Swiss nationals",
    url: "https://www.servizz.gov.mt/en/Services/web-00078",
  },
  fee: {
    label: "TVM News on the Budget 2027 bill",
    url: "https://tvmnews.mt/en/news/repubblika-condemns-budget-payment-increase-from-e50-to-e800-for-the-reunion-of-third-country-families/",
  },
};

export const SOURCES = Object.values(S);

export const FEE_ALERT = {
  title: "Fee change proposed from 1 January 2027",
  body: "The bill implementing Malta's 2027 budget would raise the first residence permit fee for family reunification from €50 to €800 for each family member. When we checked on 27 December 2026, the bill had only had its first reading. Check the current fee before you file.",
  source: S.fee,
};

export type Item = { text: string; detail?: string };
export type Track = {
  id: "non-eu" | "eu";
  tab: string;
  intro: string;
  sponsor: Item[];
  applicant: Item[];
  sources: { label: string; url: string }[];
};

export const TRACKS: Track[] = [
  {
    id: "non-eu",
    tab: "Sponsor is a non-EU resident of Malta",
    intro:
      "Family Reunification Regulations (S.L. 217.06). The sponsor applies to Identità first; the family member applies for a visa after approval and must be outside Malta when the application is made. Core family: a spouse aged 21 or over and unmarried children under 18. Other dependants are assessed case by case.",
    sponsor: [
      {
        text: "Check you qualify",
        detail:
          "A residence permit valid for at least one year and reasonable prospects of permanent residence. Identità states two years of legal residence; the EU portal says shorter residence is assessed case by case.",
      },
      {
        text: "Form G.01 for each family member",
        detail: "Apply online at expatriates.identita.gov.mt. Signed by you and the family member.",
      },
      {
        text: "Covering letter",
        detail:
          "Your legal residence, why you want reunification, and your prospects of permanent residence, with evidence.",
      },
      { text: "Copy of your Maltese residence permit and passport" },
      {
        text: "Proof of the relationship",
        detail: "Legalised marriage and birth certificates (from the applicant's side).",
      },
      {
        text: "Income",
        detail:
          "Stable and regular resources of at least the average wage in Malta plus 20% for each family member. Ask for the current figure before filing.",
      },
      {
        text: "Accommodation",
        detail:
          "Architect's attestation, lease agreement, Housing Authority registration approval and, for new applications or a new address, the Lease Agreement Professional Attestation Form.",
      },
      {
        text: "Health insurance for each dependent",
        detail:
          "At least €100,000 cover including hospitalisation, valid for the whole first year of the permit. Presented at the biometric appointment.",
      },
      {
        text: "Children: custody papers",
        detail:
          "Proof of sole custody, or the other parent's signed agreement where custody is shared.",
      },
      {
        text: "Invitation letter for the visa",
        detail:
          "Confirms you are inviting your family member to stay in Malta. Have it legalised or notarised by a notary or lawyer in Malta.",
      },
      {
        text: "Proof of accommodation for the visa",
        detail:
          "If you house the applicant free: a Declaration of Proof signed and stamped by a Maltese lawyer or notary, with your ID card and proof of residence. Otherwise a lease signed by both parties showing duration, address, the applicant's name, rent and who lives there. The declaration form says the stamped original must reach the consular office within six months.",
      },
    ],
    applicant: [
      {
        text: "Passport",
        detail:
          "Full copy. Identità's checklist asks for at least 8 months' validity; the High Commission checklist says 3 months beyond your stay. Plan for at least 8.",
      },
      {
        text: "Marriage certificate, legalised",
        detail:
          "Nepal MOFA, then the Embassy of Nepal in New Delhi, then the High Commission of Malta. Add an English translation.",
      },
      {
        text: "Birth certificate, legalised",
        detail:
          "Same chain, with an official English translation. Identità's checklist asks for it for children; VFS's page lists it without that limit, so adults should have theirs ready.",
      },
      {
        text: "Children: passports and consent",
        detail:
          "Copies of the child's and both parents' passports, a parent's consent letter, and the No Objection papers on the High Commission checklist.",
      },
      { text: "Nepali citizenship certificate", detail: "Certified true copy." },
      {
        text: "Health screening",
        detail:
          "Follow the guidance linked on Form G.01 (hpdp.gov.mt, family reunification screening).",
      },
      {
        text: "Get the Identità certificate verified first",
        detail:
          "You cannot book before the certificate is approved. Upload it at online.vfsevisa.com/mt/en/login; after the Central Visa Unit verifies it, you receive a VFS reference number by email.",
      },
      {
        text: "Long-stay (D) visa form and photo",
        detail:
          "Choose Family Reunification as the purpose, sign it, and add a recent 3.5 × 4.5 cm colour photo on white.",
      },
      {
        text: "Travel medical insurance",
        detail:
          "At least €30,000, valid across Schengen, showing your name and passport number. Identità's v2.2 list asks for at least 180 days from entry; the High Commission checklist says at least 91 days.",
      },
      {
        text: "Flight itinerary and bank statement",
        detail:
          "Your name, dates and all stops, preferably transiting outside Schengen. The High Commission checklist asks for six months of statements and a balance letter.",
      },
      {
        text: "Documentation declaration",
        detail:
          "At the appointment you declare the file complete, list what is missing, or promise the rest within five working days.",
      },
    ],
    sources: [S.identita, S.eu, S.law, S.cvu, S.visaFaq, S.vfsChecklist, S.vfs],
  },
  {
    id: "eu",
    tab: "Sponsor is an EU, EEA or Swiss citizen",
    intro:
      "This follows EU free movement rules, not S.L. 217.06, and Form G.01 is not used. A visa for a family member accompanying or joining the citizen is facilitated and free. If your sponsor is a Maltese citizen, different rules may apply, so ask before you prepare documents.",
    sponsor: [
      {
        text: "Passport or national ID card",
        detail: "Proof of your EU, EEA or Swiss citizenship.",
      },
      {
        text: "Invitation letter",
        detail:
          "Endorsed by a Maltese notary public, a consular officer, or two Maltese/EU/EEA witnesses.",
      },
      {
        text: "Proof of the relationship",
        detail:
          "The VFS checklist asks for the marriage, partnership or birth record registered in an EU/EEA state or Switzerland. Check this early if you married in Nepal.",
      },
      { text: "Flight booking", detail: "If you are travelling together." },
    ],
    applicant: [
      {
        text: "Visa application form and photo",
        detail:
          "Short stay: the Schengen form, skipping fields 21, 22, 30, 31 and 32. Long stay: the D visa form has a Family Member of an EU National option. Ask VFS which applies.",
      },
      {
        text: "Passport",
        detail:
          "Valid 3 months beyond your stay, issued within 10 years, at least 3 blank pages. Include old Schengen stamps if you have them.",
      },
      {
        text: "High Commission endorsement email",
        detail: "Needed to apply at the High Commission or VFS.",
      },
      {
        text: "Marriage or birth certificate, legalised",
        detail:
          "Nepal MOFA, then the Embassy of Nepal in New Delhi, then the High Commission of Malta.",
      },
      { text: "Nepali citizenship certificate", detail: "Certified true copy." },
      { text: "Flight reservation" },
    ],
    sources: [S.vfsEu, S.gov],
  },
];

export const PROCESS = [
  {
    step: "Legalise the family documents",
    detail: "Start here: the chain runs through Kathmandu and New Delhi.",
  },
  {
    step: "Sponsor applies to Identità",
    detail:
      "Non-EU sponsors apply online on the Identità Expatriates Portal, with the Form G.01 details and checklist. The law allows up to nine months for a decision, and longer in exceptional cases.",
  },
  {
    step: "Get the certificate verified online",
    detail: "Upload the approved certificate to receive a VFS reference number.",
  },
  {
    step: "Book and attend the VFS appointment",
    detail:
      "Bring the signed form, checklist documents and documentation declaration. VFS says to allow at least 6 to 8 weeks for long-stay visas.",
  },
  { step: "Arrive and give biometrics", detail: "The residence permit is issued by Identità." },
];

export const CIVIL_STEPS = [
  {
    step: "Get the record in Nepal",
    detail:
      "Marriage, birth or relationship certificate from the registering office, with names and dates matching the passports. Translate into English if needed.",
  },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  { step: "Embassy of Nepal, New Delhi", detail: "Legalization of the MOFA-attested original." },
  {
    step: "High Commission of Malta, New Delhi",
    detail: "Counter-legalisation. This completes the chain.",
  },
];

export const ACADEMIC_ISSUERS = [
  { level: "+2", body: "National Examinations Board (NEB)" },
  { level: "Diploma", body: "CTEVT" },
  { level: "Bachelor's and above", body: "Your university: TU, PU, KU or other" },
];

export const ACADEMIC_STEPS = [
  {
    step: "Issuing board or university",
    detail: "Verification by NEB, CTEVT or your university first.",
  },
  {
    step: "Ministry of Education",
    detail: "Ministry of Education, Science and Technology verification.",
  },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  { step: "Embassy of Nepal, New Delhi", detail: "Legalization." },
  { step: "High Commission of Malta, New Delhi", detail: "Counter-legalisation." },
];

export const CBSE_NOTE =
  "Studied under CBSE or another Indian board in Nepal? These are Indian documents, so the chain above may not be the right one. India is in the Apostille Convention and an Indian MEA apostille may apply instead. We confirm the route before you pay or send originals.";

export const TRANSLATION_NOTE =
  "Documents not in English or Maltese need translation. Form G.01 asks for a translator registered with the Maltese authorities, and Identità's policy says translations made outside Malta or the EU must themselves be apostilled or legalised. Confirm this before you order a translation.";

export const VERIFY = [
  "Which checklist edition applies: VFS links version 2.1 (18.11.2023), while Identità publishes version 2.2 (15.04.2025).",
  "Visa fees on that checklist: free up to age 6, €50 for ages 6 to 12, then €150 (standard) or €250 (extended).",
  "The residence permit fee (see the 2027 proposal above) and VFS service fees, which may also change in 2027.",
  "The current average-wage figure used for the income test.",
  "Which visa form and checklist apply to your route: standard or extended service.",
  "Item 15 of the High Commission checklist asks for an Aadhaar Card, an Indian ID. The VFS online copy leaves item 15 out. Ask VFS before submitting.",
  "Processing times and appointment availability.",
];

export const LINKS = { policy: S.policy, docs: S.docs };

export const SERIES = [
  {
    slug: "malta-family-reunification-part-1-can-we-apply",
    title: "Can my family join me in Malta?",
  },
  {
    slug: "malta-family-reunification-part-2-nepal-documents-legalization",
    title: "Get your Nepal papers ready and legalised",
  },
  {
    slug: "malta-family-reunification-part-3-sponsor-form-g01",
    title: "The sponsor’s job in Malta",
  },
  {
    slug: "malta-family-reunification-part-4-certificate-vfs-booking",
    title: "Certificate approved? Verify it, then book VFS",
  },
  {
    slug: "malta-family-reunification-part-5-d-visa-form-how-to-fill",
    title: "How to fill the long-stay (D) visa form",
  },
  {
    slug: "malta-family-reunification-part-6-supporting-documents",
    title: "The supporting papers",
  },
  {
    slug: "malta-family-reunification-part-7-vfs-appointment-day",
    title: "Appointment day at VFS",
  },
  {
    slug: "malta-family-reunification-part-8-decision-arrival-residence-card",
    title: "Waiting, decision, arrival and residence card",
  },
];
