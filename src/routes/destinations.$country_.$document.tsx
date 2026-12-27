import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { PostLinks, WhatsAppButton } from "@/components/site/Shared";
import { Stepper } from "@/components/site/reunification/Parts";
import { COUNTRY_DOCUMENT_KINDS, getCountryDocumentPage } from "@/data/countryDocuments";
import { listPublishedPostsBundled } from "@/lib/blog-bundled";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";

const H2 = "text-2xl font-bold tracking-tight text-foreground";
const LINK = "font-semibold text-primary underline";

export const Route = createFileRoute("/destinations/$country_/$document")({
  loader: ({ params }) => {
    const page = getCountryDocumentPage(params.country, params.document);
    if (!page) throw notFound();
    const all = listPublishedPostsBundled();
    const posts = page.guides.flatMap((slug) => {
      const p = all.find((x) => x.slug === slug);
      return p ? [{ slug: p.slug, title: p.title }] : [];
    });
    return { posts };
  },
  head: ({ params }) => {
    const d = getCountryDocumentPage(params.country, params.document);
    if (!d) return {};
    const path = `/destinations/${d.country}/${d.document}`;
    return {
      ...pageMeta(pageTitle(d.metaTitle), d.description, path),
      scripts: [
        breadcrumbs([
          ["Home", "/"],
          ["Destinations", "/destinations"],
          [d.countryName, `/destinations/${d.country}`],
          [COUNTRY_DOCUMENT_KINDS[d.document].label, path],
        ]),
      ],
    };
  },
  component: CountryDocumentView,
});

function CountryDocumentView() {
  const params = Route.useParams();
  const d = getCountryDocumentPage(params.country, params.document)!;
  const { posts } = Route.useLoaderData();
  const kind = COUNTRY_DOCUMENT_KINDS[d.document];
  const message = `Hi Apostille Sewa, I need ${kind.need} for ${d.countryName}. Visa type: ___`;
  const button = (
    <WhatsAppButton
      message={message}
      page={`country-document:${d.country}`}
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
            <h2 className={H2}>Rules for {d.countryName}</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {d.rules.map((r) => (
                <div key={r.label} className="rounded-xl border border-border bg-card p-4">
                  <dt className="text-sm font-semibold text-foreground">{r.label}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{r.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className={H2}>Steps in order</h2>
            <Stepper steps={d.steps} />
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
            <h2 className={H2}>Get a free check</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Send a clear photo and tell us your visa type. We confirm the steps and fees before
              you pay.
            </p>
            <div className="mt-4">{button}</div>
            <PostLinks title="Related guides" posts={posts} />
            <p className="mt-6 flex flex-wrap gap-4 text-sm">
              <Link to="/destinations/$country" params={{ country: d.country }} className={LINK}>
                All {d.countryName} steps
              </Link>
              {kind.others.map((o) => (
                <Link
                  key={o.document}
                  to="/documents/$document"
                  params={{ document: o.document }}
                  className={LINK}
                >
                  {o.label}
                </Link>
              ))}
            </p>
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
      <FloatingWhatsApp waMessage={message} />
      <MobileTabBar waMessage={message} />
    </div>
  );
}
