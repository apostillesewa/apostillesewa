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
];

export const STATE_PAGES: ApostillePage[] = STATE_DETAILS.map((s) => ({
  region: "us",
  kind: "state",
  slug: s.slug,
  label: s.name,
  h1: `${s.name} apostille for documents used abroad`,
  metaTitle: `${s.name} Apostille: Birth, Marriage, POA, Degree`,
  description: `${s.name} apostille by the ${s.office}: state fee, how it is filed, common mistakes and worldwide tracked delivery.`,
  answer: `A document issued or notarised in ${s.name} is apostilled by the ${s.office}. The US Department of State in Washington cannot apostille it.`,
  facts: [
    { label: "Who issues the apostille", text: s.office },
    { label: "State fee", text: s.fee },
    { label: "How it is filed", text: s.how },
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
