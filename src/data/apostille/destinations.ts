import type { ApostillePage, Region, Source } from "./types";
import { SOURCE, WORKFLOW } from "./shared";

// To add a country: add one entry to COUNTRIES. It creates the US and UK pages.
type Country = {
  slug: string;
  name: string;
  apostille: boolean;
  translation: string;
  note: string;
  extraMistake: string;
  sources?: Partial<Record<Region, Source[]>>;
};

const COUNTRIES: Country[] = [
  {
    slug: "spain",
    name: "Spain",
    apostille: true,
    translation:
      "Documents in English normally need a Spanish translation, often by a sworn translator recognised by Spain.",
    note: "Spanish offices often want police and civil certificates issued recently. Ask for the limit before you order.",
    extraMistake: "Using an ordinary translation where a sworn translation is required.",
  },
  {
    slug: "italy",
    name: "Italy",
    apostille: true,
    translation:
      "Documents normally need an Italian translation. Ask whether it must be sworn or certified by an Italian consulate.",
    note: "Italian offices can ask for the translation to be certified in a particular way, so confirm with the office first.",
    extraMistake:
      "Translating before the apostille without asking whether the apostille must be translated too.",
  },
  {
    slug: "finland",
    name: "Finland",
    apostille: true,
    translation:
      "Finnish Immigration Service accepts documents in Finnish, Swedish or English, so an English document often needs no translation. Other offices may differ.",
    note: "Confirm how recent the document must be with the office that asked for it.",
    extraMistake: "Ordering a translation that an English document did not need.",
    sources: {
      us: [
        {
          label: "Finnish Immigration Service: translation and legalisation",
          url: "https://migri.fi/en/interpretation-translation-and-legalisation",
        },
        SOURCE.hcch,
      ],
      uk: [
        {
          label: "Finnish Immigration Service: translation and legalisation",
          url: "https://migri.fi/en/interpretation-translation-and-legalisation",
        },
        SOURCE.hcch,
      ],
    },
  },
  {
    slug: "france",
    name: "France",
    apostille: true,
    translation:
      "Documents normally need a French translation. French offices often ask for a sworn translator.",
    note: "French offices often want civil and police certificates issued recently. Ask for the limit before you order.",
    extraMistake: "Using an ordinary translation where a sworn translation is required.",
  },
  {
    slug: "germany",
    name: "Germany",
    apostille: true,
    translation:
      "Documents normally need a German translation, often by a sworn translator. Some offices accept English, so ask first.",
    note: "German offices often want recently issued certificates. Ask for the limit before you order.",
    extraMistake: "Ordering a translation before asking whether the office accepts English.",
  },
  {
    slug: "greece",
    name: "Greece",
    apostille: true,
    translation:
      "Documents normally need an official Greek translation. Some visa steps accept English, so ask the office first.",
    note: "Greek offices often want recently issued certificates. Ask for the limit before you order.",
    extraMistake: "Ordering a translation before asking which language the office needs.",
  },
  {
    slug: "hungary",
    name: "Hungary",
    apostille: true,
    translation:
      "Documents not in Hungarian may need a Hungarian translation. Some offices accept English, so ask first.",
    note: "Hungarian offices often want recently issued certificates. Ask for the limit before you order.",
    extraMistake: "Ordering a translation before asking which language the office needs.",
  },
  {
    slug: "iceland",
    name: "Iceland",
    apostille: true,
    translation:
      "Documents not in English, Icelandic or a Nordic language need a translation by an authorised translator.",
    note: "Some Icelandic applications limit how old a certificate may be. Check the limit before you order.",
    extraMistake:
      "Using a translator not certified in Iceland without authenticating the translation.",
  },
  {
    slug: "latvia",
    name: "Latvia",
    apostille: true,
    translation: "Ask whether English is accepted or a Latvian translation is needed.",
    note: "What is accepted depends on the office and the purpose, so ask before you translate.",
    extraMistake: "Translating before the original is certified.",
  },
  {
    slug: "liechtenstein",
    name: "Liechtenstein",
    apostille: true,
    translation: "German translation is often needed. Ask which translator is accepted.",
    note: "What is accepted depends on the office and the purpose, so ask before you translate.",
    extraMistake: "Translating before the original is certified.",
  },
  {
    slug: "lithuania",
    name: "Lithuania",
    apostille: true,
    translation: "Ask whether English is accepted or a Lithuanian translation is needed.",
    note: "What is accepted depends on the office and the purpose, so ask before you translate.",
    extraMistake: "Translating before the original is certified.",
  },
  {
    slug: "luxembourg",
    name: "Luxembourg",
    apostille: true,
    translation:
      "English, French and German are generally used. Other languages need a sworn translation.",
    note: "What is accepted depends on the office and the purpose, so ask before you translate.",
    extraMistake: "Translating before the original is certified.",
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    apostille: true,
    translation:
      "Dutch, English, French and German are generally used. Other languages need a sworn translation.",
    note: "What is accepted depends on the office and the purpose, so ask before you translate.",
    extraMistake: "Translating before the original is certified.",
  },
  {
    slug: "norway",
    name: "Norway",
    apostille: true,
    translation:
      "Norwegian and English are generally used. Other languages need a certified translation.",
    note: "What is accepted depends on the office and the purpose, so ask before you translate.",
    extraMistake: "Translating before the original is certified.",
  },
  {
    slug: "slovakia",
    name: "Slovakia",
    apostille: true,
    translation:
      "Slovak translation by an official translator is usually required. Czech is accepted for some purposes.",
    note: "Check with the receiving office who may translate before you pay.",
    extraMistake: "Using a translator who is not accepted in Slovakia.",
  },
  {
    slug: "sweden",
    name: "Sweden",
    apostille: true,
    translation:
      "Documents in English or Swedish are usually accepted. Other languages need a certified translation.",
    note: "Ask the receiving office how recent the document must be.",
    extraMistake: "Sending a translation without a copy of the original-language document.",
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    apostille: true,
    translation:
      "German, French, Italian or English may be accepted, depending on the office. Check before translating.",
    note: "Rules can differ by canton, and documents may need to be recent.",
    extraMistake: "Preparing for the wrong canton or in the wrong language.",
  },
  {
    slug: "serbia",
    name: "Serbia",
    apostille: true,
    translation: "A translation into Serbian by a certified court interpreter is often required.",
    note: "Check with the office receiving the document which translation it accepts.",
    extraMistake: "Using a translation that is not by a certified court interpreter.",
  },
  {
    slug: "bosnia-and-herzegovina",
    name: "Bosnia and Herzegovina",
    apostille: true,
    translation:
      "A certified court translation into Bosnian, Croatian or Serbian is often required.",
    note: "Check how recent the certificate must be before you order it.",
    extraMistake: "Sending a certificate that is too old by the time it is filed.",
  },
  {
    slug: "japan",
    name: "Japan",
    apostille: true,
    translation: "A Japanese translation is usually needed for foreign-language documents.",
    note: "Check how recent the certificate must be before you order it.",
    extraMistake: "Filing without the Japanese translation.",
  },
  {
    slug: "uae",
    name: "the UAE",
    apostille: false,
    translation: "Some offices accept English. Others ask for an Arabic legal translation.",
    note: "The UAE is not in the apostille convention, so an apostille alone is not accepted.",
    extraMistake: "Stopping after the apostille or state certificate.",
    sources: { us: [SOURCE.uaeUs, SOURCE.dos], uk: [SOURCE.uaeUk, SOURCE.uaeGovuk] },
  },
  {
    slug: "qatar",
    name: "Qatar",
    apostille: false,
    translation: "Some offices accept English. Others ask for an Arabic legal translation.",
    note: "Qatar is not in the apostille convention, so an apostille alone is not accepted.",
    extraMistake: "Stopping after the apostille or state certificate.",
    sources: { us: [SOURCE.dos, SOURCE.hcch], uk: [SOURCE.qatar, SOURCE.abroad] },
  },
];

const chain = (region: Region, c: Country) => {
  if (region === "us")
    return c.apostille
      ? "State documents: apostille from the issuing state. FBI and other federal documents: apostille from the US Department of State."
      : `State certification for state documents, then authentication by the US Department of State, then legalisation by the ${c.slug === "uae" ? "UAE" : "Qatar"} embassy. The receiving office may ask for a final foreign ministry stamp.`;
  return c.apostille
    ? "Solicitor or notary certification if the document needs it, then the FCDO apostille."
    : `Solicitor or notary certification if the document needs it, then the FCDO apostille, then the ${c.slug === "uae" ? "UAE" : "Qatar"} embassy in London. The receiving office may ask for a final foreign ministry stamp.`;
};

const build = (region: Region, c: Country): ApostillePage => {
  const from = region === "us" ? "US" : "UK";
  const what = c.apostille ? "apostille" : "embassy legalisation";
  return {
    region,
    kind: "destination",
    slug: c.slug,
    label: `${from} documents for ${c.name}`,
    h1: `${from} documents for use in ${c.name}: ${what}`,
    metaTitle: c.apostille
      ? `${from} Apostille for ${c.name}`
      : `${from} Document Legalisation for ${c.name.replace("the ", "")}`,
    description: `How to prepare ${from} documents for ${c.name}: the order of stamps, translation and tracked delivery.`,
    answer: c.apostille
      ? `${c.name} belongs to the apostille convention, so a ${from} public document needs an apostille and normally no embassy stamp.`
      : `${c.note} ${from} documents need embassy legalisation.`,
    facts: [
      { label: "Order of steps", text: chain(region, c) },
      { label: "Translation", text: c.translation },
      {
        label: "Time",
        text: "Depends on the document and each office. We give an estimate after the free check.",
      },
      {
        label: "Fees",
        text: "Government and embassy fees differ by document. We quote the total before you pay.",
      },
    ],
    steps: WORKFLOW(from),
    mistakes: [
      c.extraMistake,
      "Not asking the receiving office how recent the document must be.",
      "Posting an original before the document type has been checked.",
    ],
    faqs: [
      {
        q: `Do I need embassy legalisation for ${c.name}?`,
        a: c.apostille
          ? "Normally no. An apostille is the international certificate used instead."
          : "Yes. An apostille alone is not enough.",
      },
      { q: "Do I need a translation?", a: c.translation },
      {
        q: "What should I check first?",
        a: c.apostille
          ? c.note
          : "Ask the employer or authority for its exact list of stamps and translations.",
      },
    ],
    sources: c.sources?.[region] ?? [region === "us" ? SOURCE.dos : SOURCE.govuk, SOURCE.hcch],
  };
};

export const DESTINATION_PAGES: ApostillePage[] = COUNTRIES.flatMap((c) => [
  build("us", c),
  build("uk", c),
]);
