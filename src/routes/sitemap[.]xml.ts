import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { COUNTRIES } from "@/lib/countries";
import { DESTINATIONS, HUB_PATH } from "@/data/reunificationDestinations";
import { SERVICES } from "@/lib/services";
import { DOCUMENT_PAGES } from "@/data/documents";
import { COUNTRY_DOCUMENT_PAGES } from "@/data/countryDocuments";
import { ORIGIN_PAGES } from "@/data/origins";
import { APOSTILLE_PAGES, HUBS, pagePath } from "@/data/apostille";
import { publishedVideos } from "@/lib/videos";
import { listPublishedPostsBundled } from "@/lib/blog-bundled";
import { publishedTrustPages } from "@/lib/company";
import { NRN_SERVICES } from "@/lib/nrn-config";

const BASE_URL = "https://apostillesewa.com";

// Change these dates when the content of those pages really changes.
const SERVICES_UPDATED = "2026-12-25";
const ROUTES_UPDATED: Record<string, string> = {
  uae: "2026-12-25",
  germany: "2026-12-25",
  italy: "2026-12-25",
  "saudi-arabia": "2026-12-25",
  qatar: "2026-12-25",
  kuwait: "2026-12-25",
};

interface Entry {
  path: string;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: string;
  lastmod?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const posts = listPublishedPostsBundled();
        const entries: Entry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.7" },
          { path: "/contact-us", changefreq: "monthly", priority: "0.9" },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          { path: "/privacy", changefreq: "yearly", priority: "0.3" },
          { path: "/destinations", changefreq: "monthly", priority: "0.8" },
          {
            path: "/company-registration-accounting",
            lastmod: "2026-12-28",
            changefreq: "monthly",
            priority: "0.7",
          },
          { path: "/visa-support", lastmod: "2026-12-26", changefreq: "monthly", priority: "0.6" },
          { path: HUB_PATH, lastmod: "2026-12-29", changefreq: "monthly", priority: "0.8" },
          {
            path: `${HUB_PATH}/check`,
            lastmod: "2026-12-29",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: `${HUB_PATH}/score`,
            lastmod: "2027-01-02",
            changefreq: "monthly",
            priority: "0.8",
          },
          ...DESTINATIONS.filter((d) => d.hasGuide).map((d) => ({
            path: `${HUB_PATH}/${d.slug}`,
            lastmod: "2026-12-27",
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...[HUBS.us.path, HUBS.uk.path, ...APOSTILLE_PAGES.map(pagePath)].map((path) => ({
            path,
            lastmod: "2026-12-28",
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...DOCUMENT_PAGES.map((d) => ({
            path: `/documents/${d.slug}`,
            lastmod: "2026-12-27",
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...COUNTRY_DOCUMENT_PAGES.map((p) => ({
            path: `/destinations/${p.country}/${p.document}`,
            lastmod: "2026-12-27",
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...ORIGIN_PAGES.map((p) => ({
            path: `/from/${p.slug}`,
            lastmod: "2026-12-27",
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          {
            path: "/services/court-marriage-nepal",
            lastmod: "2027-01-01",
            changefreq: "monthly" as const,
            priority: "0.9",
          },
          ...SERVICES.map((s) => ({
            path: `/services/${s.slug}`,
            lastmod: s.slug === "foreign-company-setup" ? "2026-12-29" : SERVICES_UPDATED,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/nrn-desk", changefreq: "monthly", priority: "0.9" },
          ...NRN_SERVICES.map((s) => ({
            path: `/nrn-desk/${s.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/parent-care", changefreq: "monthly", priority: "0.9" },
          ...publishedTrustPages().map((t) => ({ path: t.to, changefreq: "monthly" as const })),
          ...COUNTRIES.map((c) => ({
            path: `/destinations/${c.slug}`,
            lastmod: ROUTES_UPDATED[c.slug],
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...(publishedVideos().length ? [{ path: "/videos", changefreq: "weekly" as const }] : []),
          ...publishedVideos().map((v) => ({
            path: `/videos/${v.slug}`,
            lastmod: v.uploadDate.slice(0, 10),
          })),
          ...posts.map((p) => ({
            path: `/blog/${p.slug}`,
            changefreq: "weekly" as const,
            priority: "0.8",
            lastmod: p.date ? new Date(p.date).toISOString().slice(0, 10) : undefined,
          })),
        ];

        const urls = entries.map((e) =>
          [
            "  <url>",
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            "  </url>",
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          "</urlset>",
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
