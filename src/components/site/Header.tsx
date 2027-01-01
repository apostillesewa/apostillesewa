import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  Stamp,
  Building2,
  FileCheck2,
  ShieldCheck,
  FileSignature,
  HeartHandshake,
  Users,
} from "lucide-react";
import { Logo } from "./Logo";
import { buildWhatsAppUrl, GENERAL_WA_MESSAGE } from "@/lib/contact";
import { COUNTRIES } from "@/lib/countries";

type ServiceItem = { label: string; to: string; description: string; icon: typeof Stamp };
type DestinationItem = { label: string; slug: string };

const SERVICES: ServiceItem[] = [
  {
    label: "Court Marriage",
    to: "/services/court-marriage-nepal",
    description: "Foreigners marrying in Nepal",
    icon: HeartHandshake,
  },
  {
    label: "MOFA Attestation",
    to: "/services/mofa-attestation",
    description: "Foreign Ministry attestation",
    icon: Stamp,
  },
  {
    label: "Embassy Legalization",
    to: "/services/embassy-legalization",
    description: "Embassy and consulate filing",
    icon: Building2,
  },
  {
    label: "PCC Authentication",
    to: "/services/pcc-authentication",
    description: "Police clearance for visas",
    icon: ShieldCheck,
  },
  {
    label: "Attest From Abroad",
    to: "/services/attestation-from-abroad",
    description: "No need to travel to Nepal",
    icon: FileSignature,
  },
  {
    label: "MEA Apostille (India)",
    to: "/services/mea-apostille-india",
    description: "Studied in India",
    icon: Stamp,
  },
  {
    label: "Commercial Documents",
    to: "/services/commercial-document-legalization",
    description: "Company and trade papers",
    icon: Building2,
  },
  {
    label: "Degree Equivalence",
    to: "/services/degree-equivalence",
    description: "UGC applications",
    icon: FileCheck2,
  },
  {
    label: "University Certificates",
    to: "/services/university-certificate",
    description: "TU, KU and others",
    icon: FileCheck2,
  },
  {
    label: "NEB Certificate",
    to: "/services/neb-certificate",
    description: "Grade 10 and 12",
    icon: FileCheck2,
  },
  {
    label: "WES / Canada ECA",
    to: "/services/wes-canada-eca",
    description: "Transcript support",
    icon: FileCheck2,
  },
  {
    label: "Health Professionals",
    to: "/services/health-professional-documents",
    description: "Nursing and medical",
    icon: HeartHandshake,
  },
  {
    label: "VFS Support",
    to: "/services/vfs-attestation-support",
    description: "Submission preparation",
    icon: ShieldCheck,
  },
  {
    label: "Family Reunification",
    to: "/family-reunification",
    description: "Schengen, Balkans and Gulf",
    icon: Users,
  },
];

const NEPALIS_ABROAD: ServiceItem[] = [
  {
    label: "NRN Desk",
    to: "/nrn-desk",
    description: "Handle Nepal paperwork from abroad",
    icon: FileSignature,
  },
  {
    label: "Parent Care",
    to: "/parent-care",
    description: "Trusted care manager for parents in Nepal",
    icon: HeartHandshake,
  },
];

const DESTINATIONS: DestinationItem[] = [
  ...COUNTRIES.filter((c) => c.featured).map((c) => ({ label: c.name, slug: c.slug })),
];

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "destinations" | "abroad" | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<
    "services" | "destinations" | "abroad" | null
  >(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Close on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <Logo />

        <nav ref={navRef} className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          <DropdownButton
            label="Services"
            open={openMenu === "services"}
            onToggle={() => setOpenMenu(openMenu === "services" ? null : "services")}
          >
            <div className="grid w-[34rem] grid-cols-2 gap-1 p-3">
              {SERVICES.map((s) => (
                <Link
                  key={s.to}
                  to={s.to}
                  className="flex items-start gap-3 rounded-lg p-3 text-left transition-colors hover:bg-muted"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground">{s.label}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                      {s.description}
                    </span>
                  </span>
                </Link>
              ))}
              <div className="col-span-2 mt-1 flex gap-4 border-t border-border px-3 pt-3 text-sm font-semibold text-primary">
                <Link to="/us-apostille" className="hover:underline">
                  US documents
                </Link>
                <Link to="/uk-apostille" className="hover:underline">
                  UK documents
                </Link>
              </div>
              <Link
                to="/visa-support"
                className="col-span-2 mt-1 border-t border-border px-3 pb-1 pt-3 text-left text-sm text-muted-foreground hover:text-foreground"
              >
                <span className="font-semibold text-primary">Visa file support</span> · optional
                add-on: forms, insurance, reservations
              </Link>
            </div>
          </DropdownButton>

          <DropdownButton
            label="Destinations"
            open={openMenu === "destinations"}
            onToggle={() => setOpenMenu(openMenu === "destinations" ? null : "destinations")}
          >
            <div className="grid w-56 grid-cols-2 gap-0.5 p-2">
              {DESTINATIONS.map((d) => (
                <Link
                  key={d.slug}
                  to="/destinations/$country"
                  params={{ country: d.slug }}
                  className="rounded-md px-3 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {d.label}
                </Link>
              ))}
              <Link
                to="/destinations"
                className="col-span-2 rounded-md px-3 py-2 text-left text-sm font-semibold text-primary transition-colors hover:bg-muted"
              >
                All destinations →
              </Link>
              <p className="col-span-2 mt-1 border-t border-border px-3 pt-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Documents from
              </p>
              <Link
                to="/us-apostille"
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
              >
                United States
              </Link>
              <Link
                to="/uk-apostille"
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
              >
                United Kingdom
              </Link>
            </div>
          </DropdownButton>

          <DropdownButton
            label="Nepalis Abroad"
            open={openMenu === "abroad"}
            onToggle={() => setOpenMenu(openMenu === "abroad" ? null : "abroad")}
          >
            <div className="grid w-[19rem] grid-cols-1 gap-1 p-3">
              {NEPALIS_ABROAD.map((s) => (
                <Link
                  key={s.to}
                  to={s.to}
                  className="flex items-start gap-3 rounded-lg p-3 text-left transition-colors hover:bg-muted"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground">{s.label}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                      {s.description}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </DropdownButton>

          <NavLink to="/blog">Insights</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact-us">Contact</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppUrl(GENERAL_WA_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="group hidden items-center gap-2 rounded-xl bg-success px-4 py-2.5 text-sm font-bold text-success-foreground shadow-elegant transition hover:bg-success-hover sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden whitespace-nowrap md:inline lg:hidden xl:inline">
              Free document check
            </span>
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile sliding menu with accordion */}
      <div
        className={`max-h-[80vh] overflow-y-auto border-t border-border bg-background lg:hidden ${mobileOpen ? "block" : "hidden"}`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-0.5 px-3 py-3">
          <MobileAccordion
            label="Services"
            open={mobileAccordion === "services"}
            onToggle={() => setMobileAccordion(mobileAccordion === "services" ? null : "services")}
          >
            {SERVICES.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className="flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-sm font-medium text-foreground hover:bg-muted"
              >
                <s.icon className="h-3.5 w-3.5 text-primary" />
                {s.label}
              </Link>
            ))}
            <Link
              to="/us-apostille"
              className="block w-full border-t border-border/60 px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              US documents
            </Link>
            <Link
              to="/uk-apostille"
              className="block w-full px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              UK documents
            </Link>
            <Link
              to="/visa-support"
              className="block w-full border-t border-border/60 px-3 py-2.5 text-left text-sm font-semibold text-primary"
            >
              Visa file support{" "}
              <span className="font-normal text-muted-foreground">(optional add-on)</span>
            </Link>
          </MobileAccordion>

          <MobileAccordion
            label="Destinations"
            open={mobileAccordion === "destinations"}
            onToggle={() =>
              setMobileAccordion(mobileAccordion === "destinations" ? null : "destinations")
            }
          >
            {DESTINATIONS.map((d) => (
              <Link
                key={d.slug}
                to="/destinations/$country"
                params={{ country: d.slug }}
                className="block w-full rounded-md px-3 py-2.5 text-left text-sm font-medium text-foreground hover:bg-muted"
              >
                {d.label}
              </Link>
            ))}
            <Link
              to="/us-apostille"
              className="block w-full border-t border-border/60 px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              Documents from the United States
            </Link>
            <Link
              to="/uk-apostille"
              className="block w-full px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              Documents from the United Kingdom
            </Link>
          </MobileAccordion>

          <MobileAccordion
            label="Nepalis Abroad"
            open={mobileAccordion === "abroad"}
            onToggle={() => setMobileAccordion(mobileAccordion === "abroad" ? null : "abroad")}
          >
            {NEPALIS_ABROAD.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className="flex w-full items-start gap-2.5 rounded-md px-3 py-2.5 text-left text-sm font-medium text-foreground hover:bg-muted"
              >
                <s.icon className="mt-0.5 h-3.5 w-3.5 text-primary" />
                <span>
                  {s.label}
                  <span className="block text-[11px] font-normal text-muted-foreground">
                    {s.description}
                  </span>
                </span>
              </Link>
            ))}
          </MobileAccordion>

          <MobileLink to="/blog">Insights</MobileLink>
          <MobileLink to="/about">About Us</MobileLink>
          <MobileLink to="/contact-us">Contact</MobileLink>

          <a
            href={buildWhatsAppUrl(GENERAL_WA_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-semibold text-background"
          >
            <MessageCircle className="h-4 w-4" /> Free document check
          </a>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground xl:px-3"
      activeProps={{ className: "text-foreground" }}
    >
      {children}
    </Link>
  );
}

function DropdownButton({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground xl:px-3"
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        className={`absolute left-0 top-full z-50 mt-2 max-h-[75vh] overflow-y-auto rounded-xl border border-border bg-card shadow-card animate-fade-in ${open ? "block" : "hidden"}`}
      >
        {children}
      </div>
    </div>
  );
}

function MobileAccordion({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border/60">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-sm font-semibold text-foreground hover:bg-muted"
      >
        {label}
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div className={open ? "pb-2 pl-2" : "hidden"}>{children}</div>
    </div>
  );
}

function MobileLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="block rounded-md px-3 py-3 text-sm font-semibold text-foreground hover:bg-muted"
    >
      {children}
    </Link>
  );
}
