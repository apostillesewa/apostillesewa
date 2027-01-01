import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { PostLinks, WhatsAppButton } from "@/components/site/Shared";
import { Stepper } from "@/components/site/reunification/Parts";
import { DOCUMENT_PAGES, getDocumentPage } from "@/data/documents";
import { ORIGIN_PAGES } from "@/data/origins";
import { countryPageForDocument } from "@/data/countryDocuments";
import { listPublishedPostsBundled } from "@/lib/blog-bundled";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";

const H2 = "text-2xl font-bold tracking-tight text-foreground";
const LINK = "font-semibold text-primary underline";
const CARD = "rounded-xl border border-border bg-card p-4";

export const Route = createFileRoute("/documents/$document")({
  loader: ({ params }) => {
    const page = getDocumentPage(params.document);
    if (!page) throw notFound();
    const all = listPublishedPostsBundled();
    const posts = page.guides.flatMap((slug) => {
      const p = all.find((x) => x.slug === slug);
      return p ? [{ slug: p.slug, title: p.title }] : [];
    });
    return { posts };
  },
  head: ({ params }) => {
    const d = getDocumentPage(params.document);
    if (!d) return {};
    const path = `/documents/${d.slug}`;
    return {
      ...pageMeta(pageTitle(d.metaTitle), d.description, path),
      scripts: [
        breadcrumbs([
          ["Home", "/"],
          [d.name, path],
        ]),
      ],
    };
  },
  component: DocumentPageView,
});

function DocumentPageView() {
  const d = getDocumentPage(Route.useParams().document)!;
  const { posts } = Route.useLoaderData();
  const button = (
    <WhatsAppButton
      message={`Hi Apostille Sewa, I need help with a ${d.name.toLowerCase()}. Country: ___`}
      page={`document:${d.slug}`}
      service="document-legalization"
    />
  );

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {d.h1}
            </h1>
            <p className="mt-4 text-base text-muted-foreground">{d.answer}</p>
            <p className="mt-3 text-sm text-foreground" lang="ne">
              कागजातको फोटो WhatsApp मा पठाउनुहोस् — जाँच निःशुल्क।
            </p>
            <div className="mt-5">{button}</div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl space-y-12 px-4 py-10 sm:px-6">
          <section>
            <h2 className={H2}>Steps in Nepal</h2>
            <Stepper steps={d.nepalSteps} />
          </section>

          <section>
            <h2 className={H2}>Before you start, find out</h2>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {d.checks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={H2}>Route by destination country</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              For documents issued in Nepal. Your checklist has the last word.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {d.countries.map((c) => (
                <li key={c.slug} className={CARD}>
                  <Link to="/destinations/$country" params={{ country: c.slug }} className={LINK}>
                    {c.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">{c.route}</p>
                  {countryPageForDocument(c.slug, d.slug) && (
                    <Link
                      to="/destinations/$country/$document"
                      params={{
                        country: c.slug,
                        document: countryPageForDocument(c.slug, d.slug)!.document,
                      }}
                      className={`mt-2 inline-block text-sm ${LINK}`}
                    >
                      Full {c.name} steps →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={H2}>Document from another South Asian country</h2>
            <ul className="mt-4 space-y-3">
              {d.origins.map((o) => (
                <li key={o.country} className={CARD}>
                  <h3 className="text-sm font-semibold text-foreground">{o.country}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{o.route}</p>
                  {o.notFor && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      The apostille does not work for: {o.notFor}.
                    </p>
                  )}
                  {ORIGIN_PAGES.filter((p) => p.country === o.country).map((p) => (
                    <Link
                      key={p.slug}
                      to="/from/$country"
                      params={{ country: p.slug }}
                      className={`mt-2 inline-block text-sm ${LINK}`}
                    >
                      Guide for documents from {p.country} →
                    </Link>
                  ))}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={H2}>Common mistakes</h2>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {d.mistakes.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={H2}>Not sure which route is yours?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Send a clear photo and tell us the country. We check it free before you pay for
              anything.
            </p>
            <div className="mt-4">{button}</div>
            {d.slug === "marriage-and-divorce-certificate" && (
              <p className="mt-8 text-sm text-foreground">
                Need to get married first?{" "}
                <Link
                  to="/services/court-marriage-nepal"
                  className="font-semibold text-primary underline"
                >
                  Court marriage registration in Nepal
                </Link>
              </p>
            )}
            <PostLinks title="Related guides" posts={posts} />
            <h3 className="mt-8 text-sm font-semibold text-foreground">Other documents</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {DOCUMENT_PAGES.filter((x) => x.slug !== d.slug).map((x) => (
                <li key={x.slug}>
                  <Link to="/documents/$document" params={{ document: x.slug }} className={LINK}>
                    {x.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-muted-foreground">
              Sources:{" "}
              {d.sources.map((s, i) => (
                <span key={s.url}>
                  {i > 0 && " · "}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary underline"
                  >
                    {s.label}
                  </a>
                </span>
              ))}
              . Last checked {d.checked}.
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileTabBar />
    </div>
  );
}
