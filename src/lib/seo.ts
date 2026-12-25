import { SITE_URL } from "./contact";

const BRAND = " | Apostille Sewa";

/** Adds the brand only when the title stays short enough for search results. */
export function pageTitle(title: string) {
  return title.length + BRAND.length <= 62 ? title + BRAND : title;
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

export function pageMeta(title: string, description: string, path: string, type = "website") {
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
