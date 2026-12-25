// Links articles to a country hub and a service page from their slug, so no
// article needs hand-editing. New posts are picked up automatically.
import { listPublishedPostsBundled } from "./blog-bundled";
import { COUNTRIES, type Country } from "./countries";
import { getService } from "./services";

const SERVICE_RULES: [RegExp, string][] = [
  [/pcc|police/, "pcc-authentication"],
  [/nursing|health-professional/, "health-professional-documents"],
  [/corporate|commercial|tender|export|trademark|franchise|telecom|mining|pharma|seed|hydropower|fintech|aviation|automotive|marine|industrial|litigation|phytomedicine|software/, "commercial-document-legalization"],
  [/retrieve|abroad|remotely/, "attestation-from-abroad"],
  [/mofa|uae|saudi|qatar|kuwait|translat|birth|marriage/, "mofa-attestation"],
  [/embassy|legaliz/, "embassy-legalization"],
];

export function serviceForPost(slug: string) {
  const match = SERVICE_RULES.find(([re]) => re.test(slug));
  return getService(match ? match[1] : "document-verification")!;
}

export function countryForPost(slug: string) {
  return COUNTRIES.find((c) => c.keywords.some((k) => slug.includes(k)));
}

export function relatedPostsFor(country: Country, limit = 8) {
  return listPublishedPostsBundled()
    .filter((p) => country.keywords.some((k) => p.slug.includes(k)))
    .slice(0, limit);
}

export function postsForService(serviceSlug: string, limit = 6) {
  return listPublishedPostsBundled()
    .filter((p) => serviceForPost(p.slug).slug === serviceSlug)
    .slice(0, limit);
}

export function relatedToPost(slug: string, limit = 3) {
  const country = countryForPost(slug);
  const service = serviceForPost(slug).slug;
  const others = listPublishedPostsBundled().filter((p) => p.slug !== slug);
  const sameCountry = country ? others.filter((p) => countryForPost(p.slug)?.slug === country.slug) : [];
  const sameService = others.filter((p) => serviceForPost(p.slug).slug === service && !sameCountry.includes(p));
  return [...sameCountry, ...sameService].slice(0, limit);
}
