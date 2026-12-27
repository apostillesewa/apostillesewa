import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { Stepper } from "@/components/site/reunification/Parts";
import { getOriginPage, ORIGIN_PAGES } from "@/data/origins";
import { DOCUMENT_PAGES } from "@/data/documents";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";

const H2 = "text-2xl font-bold tracking-tight text-foreground";
const LINK = "font-semibold text-primary underline";

export const Route = createFileRoute("/from/$country")({
  loader: ({ params }) => {
    if (!getOriginPage(params.country)) throw notFound();
  },
  head: ({ params }) => {
    const d = getOriginPage(params.country);
    if (!d) return {};
    const path = `/from/${d.slug}`;
    return {
      ...pageMeta(pageTitle(d.metaTitle), d.description, path),
      scripts: [
        breadcrumbs([
          ["Home", "/"],
          [`Documents from ${d.country}`, path],
        ]),
      ],
    };
  },
  component: OriginView,
});

function OriginView() {
  const d = getOriginPage(Route.useParams().country)!;
  const message = `Hi Apostille Sewa, I have a document from ${d.country}. Destination country: ___`;
  const button = (
    <WhatsAppButton message={message} page={`origin:${d.slug}`} service="document-legalization" />
  );

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Using {d.adjective === "Indian" ? "an" : "a"} {d.adjective} document in Europe
            </h1>
            <p className="mt-4 text-base text-muted-foreground">{d.answer}</p>
            <div className="mt-5">{button}</div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl space-y-12 px-4 py-10 sm:px-6">
          <section>
            <h2 className={H2}>Check your destination first</h2>
            <p className="mt-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm text-foreground">
              {d.notAccepted}
            </p>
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
              Send a clear photo and tell us the destination country. We confirm whether we can
              handle your document, the steps and the fees before you pay.
            </p>
            <div className="mt-4">{button}</div>
            <h3 className="mt-8 text-sm font-semibold text-foreground">By document</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {DOCUMENT_PAGES.map((x) => (
                <li key={x.slug}>
                  <Link to="/documents/$document" params={{ document: x.slug }} className={LINK}>
                    {x.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap gap-4 text-sm">
              {ORIGIN_PAGES.filter((x) => x.slug !== d.slug).map((x) => (
                <Link
                  key={x.slug}
                  to="/from/$country"
                  params={{ country: x.slug }}
                  className={LINK}
                >
                  Documents from {x.country}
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
