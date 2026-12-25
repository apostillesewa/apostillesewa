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

// The articles that follow this one in its group, wrapping round. Taking the
// newest few every time would leave older articles with no links to them.
function nextInGroup<T extends { slug: string }>(group: T[], slug: string, limit: number) {
  const at = group.findIndex((p) => p.slug === slug);
  return [...group.slice(at + 1), ...group.slice(0, Math.max(at, 0))].slice(0, limit);
}

export function relatedToPost(slug: string, limit = 3) {
  const posts = listPublishedPostsBundled();
  const country = countryForPost(slug);
  const service = serviceForPost(slug).slug;
  const sameCountry = country
    ? nextInGroup(posts.filter((p) => countryForPost(p.slug)?.slug === country.slug), slug, limit - 1)
    : [];
  const sameService = nextInGroup(posts.filter((p) => serviceForPost(p.slug).slug === service), slug, limit + sameCountry.length)
    .filter((p) => !sameCountry.some((c) => c.slug === p.slug));
  return [...sameCountry, ...sameService].slice(0, limit);
}
