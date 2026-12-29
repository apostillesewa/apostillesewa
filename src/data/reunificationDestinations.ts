// Destinations listed in the Family Reunification hub.
// To add a country: add one record below. /family-reunification/{slug} then works with no new route.
// To publish a full guide: add it to GUIDE_SLUGS and render it in routes/family-reunification.$country.tsx.
import type { CountryCode } from "@/components/site/Flag";
import { getCountry } from "@/lib/countries";

export const HUB_PATH = "/family-reunification";

export const REGIONS = [
  { id: "schengen", label: "Schengen" },
  { id: "balkans", label: "Balkans" },
  { id: "gulf", label: "Gulf (GCC)" },
  { id: "americas", label: "Latin America" },
  { id: "asia", label: "Asia" },
] as const;

export type ReunificationRegion = (typeof REGIONS)[number]["id"];

/** Countries with a verified, published family reunification guide. */
const GUIDE_SLUGS = [
  "malta",
  "romania",
  "portugal",
  "croatia",
  "uae",
  "poland",
  "slovenia",
  "mexico",
  "austria",
  "belgium",
  "bulgaria",
  "czech-republic",
  "denmark",
  "estonia",
  "finland",
  "france",
  "germany",
  "greece",
  "hungary",
  "iceland",
  "italy",
  "latvia",
  "liechtenstein",
  "lithuania",
  "luxembourg",
  "netherlands",
  "norway",
  "slovakia",
  "spain",
  "sweden",
  "switzerland",
  "serbia",
  "bosnia-and-herzegovina",
  "malaysia",
  "japan",
];

/** Shown on every destination without a guide. */
export const INTAKE_STATUS = "Legalization & Intake Available / Rules Updating";

/** These do not legalize Nepali documents (see their notes in lib/countries.ts). */
const NO_LEGALIZATION = ["germany"];

type Record = {
  slug: string;
  regions: ReunificationRegion[];
  /** Only needed when the country is not in lib/countries.ts. */
  name?: string;
  code?: CountryCode;
};

const S: ReunificationRegion[] = ["schengen"];
const B: ReunificationRegion[] = ["balkans"];
const SB: ReunificationRegion[] = ["schengen", "balkans"];
const G: ReunificationRegion[] = ["gulf"];

const RECORDS: Record[] = [
  { slug: "mexico", regions: ["americas"] },
  { slug: "malaysia", regions: ["asia"] },
  { slug: "japan", regions: ["asia"] },
  { slug: "malta", regions: S },
  ...[
    "austria",
    "belgium",
    "czech-republic",
    "denmark",
    "estonia",
    "finland",
    "france",
    "germany",
    "hungary",
    "iceland",
    "italy",
    "latvia",
    "liechtenstein",
    "lithuania",
    "luxembourg",
    "netherlands",
    "norway",
    "poland",
    "portugal",
    "slovakia",
    "spain",
    "sweden",
    "switzerland",
  ].map((slug) => ({ slug, regions: S })),
  { slug: "bulgaria", regions: SB },
  { slug: "croatia", regions: SB },
  { slug: "greece", regions: SB },
  { slug: "romania", regions: SB },
  { slug: "slovenia", regions: SB },
  { slug: "albania", regions: B, name: "Albania", code: "AL" },
  { slug: "bosnia-and-herzegovina", regions: B, name: "Bosnia and Herzegovina", code: "BA" },
  { slug: "montenegro", regions: B, name: "Montenegro", code: "ME" },
  { slug: "north-macedonia", regions: B },
  { slug: "serbia", regions: B, name: "Serbia", code: "RS" },
  ...["uae", "saudi-arabia", "qatar", "kuwait", "oman", "bahrain"].map((slug) => ({
    slug,
    regions: G,
  })),
];

export const DESTINATIONS = RECORDS.map((r) => {
  const country = getCountry(r.slug);
  return {
    slug: r.slug,
    regions: r.regions,
    name: r.name ?? country?.name ?? r.slug,
    code: (r.code ?? country?.code) as CountryCode,
    hasGuide: GUIDE_SLUGS.includes(r.slug),
    intakeStatus: NO_LEGALIZATION.includes(r.slug)
      ? INTAKE_STATUS.replace("Legalization", "Attestation")
      : INTAKE_STATUS,
    /** Present when the site already has a /destinations/{slug} page. */
    country,
  };
}).sort((a, b) => Number(b.hasGuide) - Number(a.hasGuide) || a.name.localeCompare(b.name));

export function getDestination(slug: string) {
  return DESTINATIONS.find((d) => d.slug === slug);
}
