import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { COUNTRIES } from "@/lib/countries";
import { SERVICES } from "@/lib/services";
import { publishedVideos } from "@/lib/videos";
import { listPublishedPostsBundled } from "@/lib/blog-bundled";
import { NRN_SERVICES } from "@/lib/nrn-config";



const BASE_URL = "https://apostillesewa.com";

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
          ...SERVICES.map((s) => ({
            path: `/services/${s.slug}`,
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
          ...COUNTRIES.map((c) => ({
            path: `/destinations/${c.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...(publishedVideos().length ? [{ path: "/videos", changefreq: "weekly" as const }] : []),
          ...publishedVideos().map((v) => ({ path: `/videos/${v.slug}`, lastmod: v.uploadDate.slice(0, 10) })),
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
