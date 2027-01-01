import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { Footer } from "@/components/site/Footer";
import { getCountry, processWord, GENERAL_STEPS } from "@/lib/countries";
import { getDestination } from "@/data/reunificationDestinations";
import { COUNTRY_DOCUMENT_KINDS, COUNTRY_DOCUMENT_PAGES } from "@/data/countryDocuments";
import { relatedPostsFor } from "@/lib/related";
import { videosFor } from "@/lib/videos";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";
import { PostLinks, VideoStrip, WhatsAppButton } from "@/components/site/Shared";
import { CountryVisaSupport } from "@/components/site/VisaSupport";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { Flag } from "@/components/site/Flag";
import { ArrowLeft, CheckCircle2, ArrowRight, MessageCircle, ChevronDown } from "lucide-react";

const DOC_TYPES = [
  "Academic Degree / Transcript",
  "Birth / Marriage Certificate",
  "Police Clearance Certificate (PCC)",
  "Commercial Invoice",
];

import { WHATSAPP_NUMBER } from "@/lib/contact";
import { submitInquiry } from "@/lib/inquiries.functions";

export const Route = createFileRoute("/destinations/$country")({
  loader: ({ params }) => {
    const country = getCountry(params.country);
    if (!country) throw notFound();
    return {
      country,
      related: relatedPostsFor(country),
      videos: videosFor("countries", country.slug),
    };
  },
  head: ({ loaderData, params }) => {
    const c = loaderData?.country;
    if (!c) return {};
    const word = processWord(c);
    const path = `/destinations/${params.country}`;
    const long = `${c.name} Document ${word[0].toUpperCase()}${word.slice(1)} from Nepal`;
    return {
      ...pageMeta(
        pageTitle(long),
        `Steps, documents and guides for ${c.name} document ${word} from Nepal. Send a photo on WhatsApp for a free check.`,
        path,
      ),
      scripts: [
        breadcrumbs([
          ["Home", "/"],
          ["Destinations", "/destinations"],
          [c.name, path],
        ]),
      ],
    };
  },
  component: CountryPage,
});

function CountryPage() {
  const { country, related, videos } = Route.useLoaderData();
  const checklist = country.steps ?? GENERAL_STEPS;
  const word = processWord(country);
  const message = `Hi Apostille Sewa, I need documents for ${country.name}. Document: ___`;
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [docType, setDocType] = useState("");

  const waMessage = encodeURIComponent(
    `Hi Apostille Sewa, I would like a ${country.name} quote.\n\n• Name: ${name}\n• Document: ${docType || "To be confirmed"}\n• Destination: ${country.name}\n\nPlease confirm the next steps.`,
  );
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to all destinations
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <span className="flex h-14 w-20 items-center justify-center overflow-hidden rounded-md border border-border bg-background shadow-elegant">
                <Flag code={country.code} title={country.name} />
              </span>
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Country Hub
                </span>
                <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {country.name} document {word} from Nepal
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{country.note}</p>
              </div>
            </div>
            <div className="mt-5">
              <WhatsAppButton
                message={message}
                page={`hub:${country.slug}`}
                service={country.slug}
              />
            </div>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Steps for {country.name}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {country.source ? (
                  <>
                    Based on the{" "}
                    <a
                      href={country.source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary underline"
                    >
                      {country.source.label}
                    </a>
                    , checked {country.source.checked}. Rules change, so we confirm again for your
                    file.
                  </>
                ) : (
                  "This is the general route. We confirm the exact steps for your document and visa type before you pay."
                )}
              </p>

              <ol className="mt-8 space-y-4">
                {checklist.map((c, i) => (
                  <li
                    key={c.step}
                    className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-elegant"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <span className="text-sm font-bold">{i + 1}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Step {i + 1}
                        </span>
                      </div>
                      <h3 className="mt-0.5 text-base font-semibold text-foreground">{c.step}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{c.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              {COUNTRY_DOCUMENT_PAGES.filter((p) => p.country === country.slug).map((p) => (
                <Link
                  key={p.document}
                  to="/destinations/$country/$document"
                  params={{ country: p.country, document: p.document }}
                  className="mt-6 block rounded-2xl border border-primary/30 bg-primary/5 p-5 text-sm font-semibold text-primary"
                >
                  {COUNTRY_DOCUMENT_KINDS[p.document].link} for {country.name}: rules and steps →
                </Link>
              ))}

              {getDestination(country.slug)?.hasGuide && (
                <Link
                  to="/family-reunification/$country"
                  params={{ country: country.slug }}
                  className="mt-6 block rounded-2xl border border-primary/30 bg-primary/5 p-5 text-sm font-semibold text-primary"
                >
                  Joining family in {country.name}? See the family reunification guide →
                </Link>
              )}

              <CountryVisaSupport country={country} />

              <VideoStrip videos={videos} />
              <PostLinks title={`${country.name} guides`} posts={related} />

              <p className="mt-8 text-sm text-foreground">
                Need to get married in Nepal first?{" "}
                <Link
                  to="/services/court-marriage-nepal"
                  className="font-semibold text-primary underline"
                >
                  Start with court marriage registration
                </Link>
                . Already married?{" "}
                <Link
                  to="/documents/$document"
                  params={{ document: "marriage-and-divorce-certificate" }}
                  className="font-semibold text-primary underline"
                >
                  Legalise your marriage certificate
                </Link>
                .
              </p>

              <div className="mt-10 flex flex-wrap gap-4 text-sm font-semibold text-primary">
                <Link
                  to="/services/$slug"
                  params={{ slug: "mofa-attestation" }}
                  className="underline"
                >
                  MOFA attestation
                </Link>
                <Link
                  to="/services/$slug"
                  params={{ slug: "pcc-authentication" }}
                  className="underline"
                >
                  Police clearance
                </Link>
                <Link
                  to="/services/$slug"
                  params={{ slug: "attestation-from-abroad" }}
                  className="underline"
                >
                  Apply from abroad
                </Link>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                {!submitted ? (
                  <>
                    <h2 className="text-lg font-bold text-foreground">Prefer a call back?</h2>
                    <p className="text-sm text-muted-foreground">
                      Leave your number. Cost and timing are confirmed for your file.
                    </p>

                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        try {
                          await submitInquiry({
                            data: {
                              name,
                              phone,
                              country: country.name,
                              message: `Quote request for ${country.name}. Document: ${docType || "To be confirmed"}`,
                              source: "country",
                            },
                          });
                        } catch {
                          /* still show the WhatsApp step */
                        }
                        setSubmitted(true);
                      }}
                      className="mt-5 space-y-3"
                    >
                      <input
                        required
                        type="text"
                        value={name}
                        maxLength={100}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                      <input
                        required
                        type="tel"
                        value={phone}
                        maxLength={20}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="WhatsApp number"
                        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />

                      <div className="relative">
                        <select
                          value={docType}
                          onChange={(e) => setDocType(e.target.value)}
                          className="w-full appearance-none rounded-lg border border-input bg-background px-3.5 py-2.5 pr-9 text-sm font-medium text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/15"
                        >
                          <option value="">Document type (optional)</option>
                          {DOC_TYPES.map((d) => (
                            <option key={d}>{d}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      </div>

                      <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-success py-3 text-sm font-semibold text-success-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:bg-success/92">
                        <MessageCircle className="h-4 w-4" />
                        Request a quote
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-3 py-4 text-center">
                    <div className="relative">
                      <div className="absolute inset-0 -z-10 animate-ping rounded-full bg-success/30" />
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success animate-scale-in">
                        <CheckCircle2 className="h-8 w-8" strokeWidth={2.4} />
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-foreground">Details received</h4>
                    <p className="max-w-xs text-sm text-muted-foreground">
                      Continue on WhatsApp to send your document photo.
                    </p>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-2 rounded-lg bg-success px-5 py-3 text-sm font-semibold text-success-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:bg-success/92"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirm on WhatsApp
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp waMessage={message} />
      <MobileTabBar waMessage={message} />
    </div>
  );
}
