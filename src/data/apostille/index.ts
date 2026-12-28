import type { ApostillePage, Region } from "./types";
import { US_DOCUMENT_PAGES } from "./us";
import { UK_DOCUMENT_PAGES } from "./uk";
import { STATE_PAGES } from "./states";
import { DESTINATION_PAGES } from "./destinations";

export const APOSTILLE_PAGES: ApostillePage[] = [
  ...US_DOCUMENT_PAGES,
  ...STATE_PAGES,
  ...UK_DOCUMENT_PAGES,
  ...DESTINATION_PAGES,
];

export const HUBS = {
  us: {
    path: "/us-apostille",
    name: "US apostille",
    h1: "US apostille, notarisation and translation",
    metaTitle: "US Apostille Services: State and Federal",
    description:
      "State and federal apostilles for US documents, certified translation and tracked worldwide delivery. Free photo check on WhatsApp.",
    answer:
      "A US document gets its apostille from the government that issued it: the state for state documents, the US Department of State for federal ones. We check which applies, file it and deliver it.",
  },
  uk: {
    path: "/uk-apostille",
    name: "UK apostille",
    h1: "UK apostille and embassy legalisation",
    metaTitle: "UK Apostille Services: FCDO and Embassy",
    description:
      "FCDO apostille for UK documents, solicitor certification, embassy legalisation, translation and tracked delivery. Free photo check.",
    answer:
      "UK documents are apostilled by the FCDO Legalisation Office. Official certificates go straight there. Degrees, powers of attorney and copies are certified by a solicitor or notary first.",
  },
} as const;

export function pagePath(p: ApostillePage) {
  return `${HUBS[p.region].path}${p.kind === "destination" ? "/for" : ""}/${p.slug}`;
}

export function findPage(region: Region, slug: string, destination = false) {
  return APOSTILLE_PAGES.find(
    (p) => p.region === region && p.slug === slug && (p.kind === "destination") === destination,
  );
}
