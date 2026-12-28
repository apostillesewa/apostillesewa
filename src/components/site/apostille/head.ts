import { HUBS, pagePath } from "@/data/apostille";
import type { ApostillePage, Region } from "@/data/apostille/types";
import { breadcrumbs, jsonLd, pageMeta, pageTitle } from "@/lib/seo";

export function hubHead(region: Region) {
  const h = HUBS[region];
  return {
    ...pageMeta(pageTitle(h.metaTitle), h.description, h.path),
    scripts: [
      breadcrumbs([
        ["Home", "/"],
        [h.name, h.path],
      ]),
    ],
  };
}

export function apostilleHead(page: ApostillePage) {
  const h = HUBS[page.region];
  const path = pagePath(page);
  return {
    ...pageMeta(pageTitle(page.metaTitle), page.description, path),
    scripts: [
      breadcrumbs([
        ["Home", "/"],
        [h.name, h.path],
        [page.label, path],
      ]),
      jsonLd({
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    ],
  };
}
