import type { ApostillePage } from "./types";
import { SOURCE, WORKFLOW } from "./shared";

/** Every state we accept. A state gets its own page only when it has an entry in STATE_DETAILS. */
export const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

// To add a state page: check the state office's own website, then add one entry here.
const STATE_DETAILS: {
  slug: string;
  name: string;
  office: string;
  fee: string;
  how: string;
  time?: string;
  watch: string[];
  source: { label: string; url: string };
}[] = [
  {
    slug: "california",
    name: "California",
    office: "California Secretary of State",
    fee: "20 US dollars for each apostille. In person, there is also a 6 dollar fee for each different official signature.",
    how: "By mail (Sacramento office only) or in person.",
    watch: [
      "A photocopy is not accepted. The document must be signed by a California official, or be an original notarised or certified document.",
    ],
    source: SOURCE.ca,
  },
  {
    slug: "texas",
    name: "Texas",
    office: "Texas Secretary of State",
    fee: "15 US dollars for each document.",
    how: "By mail or in person in Austin.",
    watch: [
      "Use an original certified copy or a Texas notarised document.",
      "Texas has asked for public records to have been issued within the last five years. We check the current rule before posting.",
    ],
    source: SOURCE.tx,
  },
  {
    slug: "new-york",
    name: "New York",
    office: "New York Department of State",
    fee: "10 US dollars for each document, plus any county clerk fee.",
    how: "By mail or in person.",
    watch: [
      "A notarised document must first be certified by the County Clerk of the notary's county.",
      "New York City records can need extra certification first.",
    ],
    source: SOURCE.ny,
  },
  {
    slug: "florida",
    name: "Florida",
    office: "Florida Department of State, Division of Corporations",
    fee: "10 US dollars for each document. 20 dollars for documents certified by a county Clerk of the Court.",
    how: "By mail or in person in Tallahassee.",
    watch: [
      "A photocopy is not accepted. Send an original certified copy or an original notarised document.",
    ],
    source: SOURCE.fl,
  },
  {
    slug: "illinois",
    name: "Illinois",
    office: "Illinois Secretary of State",
    fee: "2 US dollars for each apostille.",
    how: "By mail or in person, including the Chicago office and some other state locations.",
    watch: [
      "Birth and marriage certificates must be certified by the County Clerk or local registrar.",
      "A divorce decree must be certified by the Circuit Clerk of the court.",
      "Diplomas and transcripts need a school official's original signature and an Illinois notary.",
    ],
    source: {
      label: "Illinois Secretary of State: apostilles",
      url: "https://www.ilsos.gov/departments/index/apostilles.html",
    },
  },
  {
    slug: "new-jersey",
    name: "New Jersey",
    office: "New Jersey Department of the Treasury, Division of Revenue and Enterprise Services",
    fee: "25 US dollars for each apostille (a lower fee applies to adoptions).",
    how: "Ordered online, then the documents are mailed or dropped off.",
    watch: [
      "For a birth or marriage record, order the certified copy from the state marked for an apostille.",
      "Send the original or a certified copy with its original signature. New Jersey does not handle other states' records.",
    ],
    source: {
      label: "New Jersey Treasury: apostilles",
      url: "https://www.nj.gov/treasury/revenue/apostilles.shtml",
    },
  },
  {
    slug: "massachusetts",
    name: "Massachusetts",
    office: "Secretary of the Commonwealth of Massachusetts",
    fee: "6 US dollars for each document.",
    how: "By mail or in person in Boston.",
    watch: [
      "The document needs an original signature of a Massachusetts notary, justice of the peace, clerk or registrar. A photocopied signature is not accepted.",
    ],
    source: {
      label: "Secretary of the Commonwealth: apostilles",
      url: "https://www.sec.state.ma.us/divisions/commissions/apostilles.htm",
    },
  },
  {
    slug: "virginia",
    name: "Virginia",
    office: "Secretary of the Commonwealth of Virginia",
    fee: "10 US dollars for each document. Extra documents signed by the same official on the same date for the same country are 5 dollars.",
    how: "Submitted to the Authentication Office with a cover letter.",
    watch: [
      "Only original signatures are accepted.",
      "Diplomas and transcripts from another state cannot be certified in Virginia.",
    ],
    source: {
      label: "Secretary of the Commonwealth: how to submit",
      url: "https://www.commonwealth.virginia.gov/official-documents/authentications/how-to-submit/",
    },
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    office: "Pennsylvania Department of State",
    fee: "15 US dollars for each document.",
    how: "By mail or walk-in in Harrisburg.",
    time: "By mail, the state says to allow about 2 to 3 weeks, not counting post.",
    watch: [
      "Send the original with its signature and seal, not a copy.",
      "The notarial certificate on a notarised document must be in English.",
    ],
    source: {
      label: "Pennsylvania Department of State: document certification",
      url: "https://www.pa.gov/agencies/dos/programs/document-certification",
    },
  },
  {
    slug: "washington",
    name: "Washington",
    office: "Washington Secretary of State",
    fee: "15 US dollars for each document. Expedited service costs extra.",
    how: "By mail to Olympia, or in person.",
    time: "Standard processing is typically 7 to 10 business days after receipt.",
    watch: [
      "This page is for Washington State, not Washington D.C.",
      "Do not mix it up with the US Department of State, which handles federal documents.",
    ],
    source: {
      label: "Washington Secretary of State: apostilles",
      url: "https://www.sos.wa.gov/corporations-charities/apostilles-services-information-resource-page",
    },
  },
];

export const STATE_PAGES: ApostillePage[] = STATE_DETAILS.map((s) => ({
  region: "us",
  kind: "state",
  slug: s.slug,
  label: s.name,
  h1: `${s.name} apostille for documents used abroad`,
  metaTitle: `${s.name} Apostille: Birth, Marriage, POA, Degree`,
  description: `${s.name} apostille: state fee, how it is filed, common mistakes and worldwide tracked delivery.`,
  answer: `A document issued or notarised in ${s.name} is apostilled by the ${s.office}. The US Department of State in Washington cannot apostille it.`,
  facts: [
    { label: "Who issues the apostille", text: s.office },
    { label: "State fee", text: s.fee },
    { label: "How it is filed", text: s.how },
    ...(s.time ? [{ label: "State processing time", text: s.time }] : []),
    { label: "Our service fee", text: "Quoted on WhatsApp after the free check, before you pay." },
  ],
  steps: WORKFLOW("US"),
  mistakes: [
    ...s.watch,
    "Sending a state document to the US Department of State. It is returned unprocessed.",
    "An FBI background check is federal. It cannot be apostilled by any state.",
  ],
  faqs: [
    {
      q: `Can you help if I no longer live in ${s.name}?`,
      a: `Yes. The apostille follows where the document was issued or notarised, not where you live now.`,
    },
    {
      q: "Is the apostille enough for every country?",
      a: "No. It works in countries that belong to the apostille convention. The UAE and Qatar need embassy legalisation instead.",
    },
    {
      q: "Do you translate the document?",
      a: "We arrange certified translation where the receiving country asks for it. Tell us the country and language.",
    },
  ],
  sources: [s.source, SOURCE.dos],
}));
