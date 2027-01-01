import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { LogoMark } from "./Logo";
import {
  PHONE_DISPLAY,
  PHONE_E164,
  PHONE2_DISPLAY,
  PHONE2_E164,
  EMAIL,
  ADDRESS_LINE,
} from "@/lib/contact";
import { subscribeNewsletter } from "@/lib/newsletter.functions";
import { listPublishedPostsBundled } from "@/lib/blog-bundled";
import { publishedTrustPages, REGISTRATION } from "@/lib/company";
import { FOOTER_DOCUMENTS } from "@/lib/serviceDocuments";

export function Footer() {
  const latest = listPublishedPostsBundled().slice(0, 3);
  const trustRef = useRef<HTMLDivElement>(null);

  // Load Trustpilot only when the footer comes into view.
  useEffect(() => {
    const el = trustRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const w = window as Window & {
          Trustpilot?: { loadFromElement(e: Element, force: boolean): void };
        };
        if (w.Trustpilot) return w.Trustpilot.loadFromElement(el, true);
        if (document.querySelector("script[data-trustpilot]")) return;
        const script = document.createElement("script");
        script.src = "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";
        script.async = true;
        script.dataset.trustpilot = "1";
        document.body.appendChild(script);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[1.4fr_1fr_1fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5" aria-label="Apostille Sewa — Home">
              <LogoMark className="h-9 w-9" />
              <span className="text-base font-extrabold tracking-tight">
                Apostille<span className="font-normal text-primary"> Sewa</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Nepal's document legalization and NRN support service — for people moving abroad and
              Nepalis already living there.
            </p>
            <NewsletterForm />
          </div>

          <FooterCol
            title="Services"
            items={[
              { label: "Court Marriage in Nepal", to: "/services/court-marriage-nepal" },
              { label: "MOFA Attestation", to: "/services/mofa-attestation" },
              { label: "Gulf Employers", to: "/services/police-clearance-gulf-employers" },
              { label: "Embassy Legalization", to: "/services/embassy-legalization" },
              { label: "PCC Authentication", to: "/services/pcc-authentication" },
              { label: "Document Verification", to: "/services/document-verification" },
              { label: "Attest From Abroad", to: "/services/attestation-from-abroad" },
              { label: "Get Documents From Nepal", to: "/nrn-desk/documents-records" },
              { label: "Track Your Documents", to: "/track" },
              { label: "Company & Accounting", to: "/company-registration-accounting" },
              { label: "MEA Apostille (India)", to: "/services/mea-apostille-india" },
              { label: "Commercial Documents", to: "/services/commercial-document-legalization" },
              { label: "Degree Equivalence", to: "/services/degree-equivalence" },
              { label: "Translation", to: "/services/translation" },
              { label: "For Manpower Agencies", to: "/services/manpower-agencies" },
              { label: "For Consultancies", to: "/services/education-consultancies" },
              { label: "Family Reunification", to: "/family-reunification" },
              { label: "Visa File Support (optional)", to: "/visa-support" },
            ]}
          />
          <FooterCol
            title="Destinations"
            items={[
              { label: "UAE", to: "/destinations/uae" },
              { label: "Saudi Arabia", to: "/destinations/saudi-arabia" },
              { label: "Qatar", to: "/destinations/qatar" },
              { label: "Poland", to: "/destinations/poland" },
              { label: "Germany", to: "/destinations/germany" },
              { label: "Croatia", to: "/destinations/croatia" },
              { label: "Portugal", to: "/destinations/portugal" },
              { label: "Italy", to: "/destinations/italy" },
              { label: "All destinations →", to: "/destinations" },
              { label: "US documents", to: "/us-apostille" },
              { label: "UK documents", to: "/uk-apostille" },
            ]}
          />
          <div>
            <FooterCol
              title="Nepalis Abroad"
              items={[
                { label: "NRN Desk", to: "/nrn-desk" },
                { label: "Power of Attorney", to: "/nrn-desk/power-of-attorney" },
                { label: "Property & Land", to: "/nrn-desk/property-land" },
                { label: "Parent Care", to: "/parent-care" },
              ]}
            />
            <h4 className="mt-8 text-xs font-semibold uppercase tracking-wider text-foreground">
              Documents
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {FOOTER_DOCUMENTS.map((d) => (
                <li key={d.document}>
                  <Link
                    to="/documents/$document"
                    params={{ document: d.document }}
                    className="hover:text-foreground"
                  >
                    {d.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Latest Articles
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {latest.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="line-clamp-2 hover:text-foreground"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" /> {ADDRESS_LINE}
              </li>
              <li>
                <a
                  href={`tel:${PHONE_E164}`}
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  <Phone className="h-3.5 w-3.5" /> {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE2_E164}`}
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  <Phone className="h-3.5 w-3.5" /> {PHONE2_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  <Mail className="h-3.5 w-3.5" /> {EMAIL}
                </a>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="inline-flex font-semibold text-primary hover:underline"
                >
                  Visit Contact Page →
                </Link>
              </li>
              <li>
                <Link to="/blog" className="inline-flex hover:text-foreground">
                  Insights
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border py-6">
          <div className="mx-auto flex max-w-xl justify-center px-4">
            <div
              ref={trustRef}
              className="trustpilot-widget w-full overflow-hidden"
              data-locale="en-US"
              data-template-id="56278e9abfbbba0bdcd568bc"
              data-businessunit-id="6a6103c64cd5133eae3e953b"
              data-style-height="52px"
              data-style-width="100%"
              data-token="c0e19964-5fcc-4b1c-9a35-f6d148181248"
            >
              <a
                href="https://www.trustpilot.com/review/apostillesewa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Trustpilot
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Apostille Sewa. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link to="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/review" className="hover:text-foreground">
              Leave a review
            </Link>
            {publishedTrustPages().map((t) => (
              <Link key={t.to} to={t.to} className="hover:text-foreground">
                {t.label}
              </Link>
            ))}
            <span>
              Registered document legalization facilitator · Kathmandu
              {REGISTRATION && <> · Reg. No. {REGISTRATION}</>}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (state === "busy") return;
        setState("busy");
        try {
          await subscribeNewsletter({ data: { email } });
          setState("ok");
        } catch {
          setState("err");
        }
      }}
      className="mt-5 max-w-sm"
    >
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-foreground">
        Embassy updates in your inbox
      </label>
      {state === "ok" ? (
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-success/10 px-2.5 py-1.5 text-xs text-success">
          <CheckCircle2 className="h-3.5 w-3.5" /> Subscribed — thank you.
        </p>
      ) : (
        <div className="mt-2 flex gap-2">
          <input
            required
            type="email"
            maxLength={255}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
          <button
            disabled={state === "busy"}
            className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:-translate-y-0.5 transition-all disabled:opacity-60"
          >
            {state === "busy" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <ArrowRight className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      )}
      <p className="mt-1.5 text-[11px] text-muted-foreground">
        Occasional embassy updates only. See our{" "}
        <Link to="/privacy" className="underline hover:text-foreground">
          Privacy Policy
        </Link>
        .
      </p>
      {state === "err" && (
        <p className="mt-1 text-[11px] text-destructive">Couldn't subscribe. Try again.</p>
      )}
    </form>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="hover:text-foreground">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
