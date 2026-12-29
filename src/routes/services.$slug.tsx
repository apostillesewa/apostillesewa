import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { PostLinks, VideoStrip, WhatsAppButton } from "@/components/site/Shared";
import { getService } from "@/lib/services";
import { SERVICE_DOCUMENTS } from "@/lib/serviceDocuments";
import { postsForService } from "@/lib/related";
import { videosFor } from "@/lib/videos";
import { breadcrumbs, jsonLd, pageMeta, pageTitle } from "@/lib/seo";
import { SITE_URL } from "@/lib/contact";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return {
      service,
      posts: postsForService(service.slug),
      videos: videosFor("services", service.slug),
    };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return {};
    const path = `/services/${s.slug}`;
    return {
      ...pageMeta(pageTitle(s.metaTitle), s.description, path),
      scripts: [
        jsonLd({
          "@type": "Service",
          name: s.h1,
          description: s.description,
          url: `${SITE_URL}${path}`,
          areaServed: { "@type": "Country", name: "Nepal" },
          provider: { "@id": `${SITE_URL}/#business` },
        }),
        breadcrumbs([
          ["Home", "/"],
          [s.title, path],
        ]),
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { service: s, posts, videos } = Route.useLoaderData();
  const message =
    s.cta?.message ?? `Hi Apostille Sewa, I need help with ${s.title}. Country: ___ Document: ___`;

  // Leave out documents the "Related" list already links to.
  const documents = (SERVICE_DOCUMENTS[s.slug] ?? []).filter(
    (d) => !s.related.some((r) => r.to === `/documents/${d.document}`),
  );

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
            <nav className="text-xs text-muted-foreground">
              <Link to="/" className="hover:text-foreground">
                Home
              </Link>{" "}
              › {s.title}
            </nav>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {s.h1}
            </h1>
            <p className="mt-3 text-base text-muted-foreground">{s.intro}</p>
            <div className="mt-5">
              <WhatsAppButton
                message={message}
                page={`service:${s.slug}`}
                service={s.slug}
                label={s.cta?.label}
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <h2 className="text-xl font-bold text-foreground">What to send</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-foreground">
            {s.documents.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          {s.papers && (
            <>
              <h2 className="mt-10 text-xl font-bold text-foreground">Company papers we handle</h2>
              <ul className="mt-3 space-y-2">
                {s.papers.map((p) => (
                  <li key={p.name} className="rounded-xl border border-border bg-card p-4">
                    <h3 className="text-sm font-bold text-foreground">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Issued by: {p.from}</p>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="mt-10 text-xl font-bold text-foreground">Steps</h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-foreground">
            {s.steps.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>

          <h2 className="mt-10 text-xl font-bold text-foreground">What goes wrong</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-foreground">
            {s.pitfalls.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          {s.note && <p className="mt-6 text-xs text-muted-foreground">{s.note}</p>}
          {s.bulkRate && (
            <p className="mt-6 text-sm font-semibold text-foreground">
              Sending files in bulk? We have a separate B2B rate. Contact us for it.
            </p>
          )}
          <p className="mt-6 text-sm text-muted-foreground">
            Cost and timing depend on the document and destination. Ask for both in writing before
            you pay.
          </p>

          {s.sources && (
            <ul className="mt-3 space-y-1 text-xs">
              {s.sources.map((x) => (
                <li key={x.url}>
                  <a
                    href={x.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    {x.label}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <h2 className="mt-10 text-xl font-bold text-foreground">Related</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {s.related.map((r) => (
              <li key={r.to}>
                <Link
                  to={r.to}
                  className="inline-block rounded-lg border border-border px-3 py-2 text-sm font-semibold text-primary"
                >
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>

          {documents.length > 0 && (
            <>
              <h2 className="mt-10 text-xl font-bold text-foreground">Steps by document</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {documents.map((d) => (
                  <li key={d.document}>
                    <Link
                      to="/documents/$document"
                      params={{ document: d.document }}
                      className="inline-block rounded-lg border border-border px-3 py-2 text-sm font-semibold text-primary"
                    >
                      {d.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          {s.slug === "mea-apostille-india" && (
            <p className="mt-6 text-sm">
              <Link
                to="/from/$country"
                params={{ country: "india" }}
                className="font-semibold text-primary underline"
              >
                Using an Indian document in Europe →
              </Link>
            </p>
          )}
          <VideoStrip videos={videos} />
          <PostLinks title="Guides" posts={posts} />
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp waMessage={message} />
      <MobileTabBar waMessage={message} />
    </div>
  );
}
