import { SITE_URL } from "./contact";

const BRAND = " | Apostille Sewa";

/** Shortens only the browser-tab title, so search results do not cut it off. The heading stays. */
export function shortTitle(title: string, max = 70) {
  if (title.length <= max) return title;
  let t = title.replace(/\s*\([^)]*\)/g, "").replace(/ Family (Reunification|Visa) Part /, " Family Part ");
  if (t.length <= max) return t;
  const colon = t.indexOf(":");
  if (colon >= 35 && colon <= max) return t.slice(0, colon);
  t = t.slice(0, max + 1).replace(/\s+\S*$/, "");
  return t.replace(/(\s+(and|or|for|the|to|in|of|a|an|from|with|on|at|your|&))+$/i, "").replace(/[\s,:;|&\u2013\u2014-]+$/, "");
}

export function clipDescription(text: string, max = 160) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 3).replace(/\s+\S*$/, "").replace(/[\s,.;:]+$/, "")}...`;
}

/** Adds the brand only when the title stays short enough for search results. */
export function pageTitle(title: string) {
  return title.length + BRAND.length <= 62 ? title + BRAND : shortTitle(title);
}

export function jsonLd(data: Record<string, unknown>) {
  return { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", ...data }) };
}

export function breadcrumbs(items: [name: string, path: string][]) {
  return jsonLd({
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
  });
}

export function pageMeta(title: string, fullDescription: string, path: string, type = "website") {
  const description = clipDescription(fullDescription);
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
