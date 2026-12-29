import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";

const PATH = "/company-registration-accounting";
const MESSAGE =
  "Hi Apostille Sewa, I need help with company registration or accounting. Country: ___ Service: ___";

const NEPAL = [
  [
    "Company registration",
    "Name approval, memorandum and articles, and filing with the Office of the Company Registrar.",
    "Send: two or three company names, what the business will do, and each owner's citizenship or passport.",
  ],
  [
    "Tax and PAN",
    "PAN registration, VAT registration where it applies, and tax returns.",
    "Send: the company registration certificate and the office address papers.",
  ],
  [
    "Bookkeeping",
    "Recording sales, purchases, expenses and salaries, with regular reports.",
    "Send: invoices, bills, bank statements and payroll details.",
  ],
  [
    "Audit",
    "Yearly audit by a licensed auditor.",
    "Send: the year's books, bank statements and last year's audit report, if there is one.",
  ],
  [
    "Foreign investment approval",
    "The file for the Department of Industry, then company registration.",
    "Send: investor passport, company papers if a foreign company is investing, the business plan and the amount.",
  ],
];

const ABROAD = ["Australia", "United States", "New Zealand", "European countries"];

const STEPS = [
  ["Message us", "Tell us the country, the type of business and what you need."],
  [
    "Get it in writing",
    "We confirm the work, the documents needed, the fee and the expected time.",
  ],
  [
    "Share your files",
    "Send clear scans. We tell you if an original or a certified copy is needed.",
  ],
  ["Receive the work", "You check the details before anything is filed in your name."],
];

const FAQ = [
  [
    "Can a foreigner register a company in Nepal?",
    "Yes, in sectors open to foreign investment, after approval from the Department of Industry. Some sectors are closed to foreigners, so ask before you plan.",
  ],
  [
    "How much must a foreign investor bring?",
    "The general minimum is NPR 2 crore (20 million) for each foreign investor. IT businesses approved on the automatic route have no minimum. The government can change these rules, so we check them again before you apply.",
  ],
  [
    "I live abroad. Can this be done without coming to Nepal?",
    "Much of it can be prepared online. A power of attorney or attested papers may be needed, and we can help with those.",
  ],
  [
    "Do you file tax returns in Australia, the US, New Zealand or Europe?",
    "We do the accounting work. Where local law requires a registered tax agent or a licensed accountant to file or sign, that person has to do it.",
  ],
];

export const Route = createFileRoute("/company-registration-accounting")({
  head: () => ({
    ...pageMeta(
      pageTitle("Company Registration & Accounting in Nepal"),
      "Company registration, PAN, bookkeeping, audit and foreign investment approval in Nepal, plus accounting for businesses in Australia, the US, New Zealand and Europe.",
      PATH,
    ),
    scripts: [
      breadcrumbs([
        ["Home", "/"],
        ["Company Registration & Accounting", PATH],
      ]),
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Company registration and accounting
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              Start and run a business in Nepal, or get your accounts done for a business abroad.
              This work is handled with our accounting partner, Arthik Advisor.
            </p>
            <div className="mt-5">
              <WhatsAppButton
                message={MESSAGE}
                page="company-accounting"
                service="company-accounting"
                label="Ask on WhatsApp"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6">
          <section>
            <h2 className="text-2xl font-bold text-foreground">In Nepal</h2>
            <ul className="mt-5 space-y-3">
              {NEPAL.map(([title, detail, send]) => (
                <li key={title} className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="text-base font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                  <p className="mt-2 text-sm text-foreground">{send}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">Accounting for businesses abroad</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Bookkeeping and accounts, done from Nepal, for businesses and accounting firms in:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {ABROAD.map((c) => (
                <li
                  key={c}
                  className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground"
                >
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              Tell us the accounting software you use, how many transactions you have in a month and
              which reports you need. Before sharing records, agree with us in writing who can see
              them and how they are sent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">How it works</h2>
            <ol className="mt-5 space-y-3">
              {STEPS.map(([title, detail], i) => (
                <li key={title} className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {i + 1}. {title}.
                  </span>{" "}
                  {detail}
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">Questions</h2>
            <div className="mt-5 space-y-4">
              {FAQ.map(([q, a]) => (
                <div key={q}>
                  <h3 className="text-sm font-semibold text-foreground">{q}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              A company abroad setting up here? See{" "}
              <Link
                to="/services/$slug"
                params={{ slug: "foreign-company-setup" }}
                className="font-semibold text-primary underline"
              >
                documents for foreign companies
              </Link>
              .
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Sending company papers abroad? See{" "}
              <Link
                to="/services/$slug"
                params={{ slug: "commercial-document-legalization" }}
                className="font-semibold text-primary underline"
              >
                commercial document legalization
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp waMessage={MESSAGE} />
      <MobileTabBar waMessage={MESSAGE} />
    </div>
  );
}
