import { useEffect, useRef } from "react";
import { MessageCircle, MapPin, Clock, FileCheck2 } from "lucide-react";
import { buildWhatsAppUrl, GENERAL_WA_MESSAGE } from "@/lib/contact";
import { waTrackProps } from "@/lib/whatsapp-track";
import { Link } from "@tanstack/react-router";
import { PathFinder } from "./PathFinder";

const CHOICE = "flex min-h-12 items-center justify-center rounded-lg border border-border bg-card px-2 py-2 text-foreground hover:border-primary";
const FEATURABLE_SRC = "https://featurable.com/assets/bundle.js";

export function Hero() {
  const reviewsRef = useRef<HTMLDivElement>(null);

  // Load the reviews widget only when it is about to be seen.
  useEffect(() => {
    const el = reviewsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      if (document.querySelector(`script[src="${FEATURABLE_SRC}"]`)) return;
      const script = document.createElement("script");
      script.src = FEATURABLE_SRC;
      script.defer = true;
      script.charset = "UTF-8";
      document.body.appendChild(script);
    }, { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      {/* Ultra-faint engineering grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37,99,235,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.045) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, #000 40%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, #000 40%, transparent 85%)",
        }}
      />
      {/* Soft radial glow behind Path-Finder */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 78% 45%, rgba(37,99,235,0.10), transparent 55%), radial-gradient(circle at 12% 10%, rgba(37,99,235,0.04), transparent 50%), radial-gradient(circle at 100% 100%, rgba(16,185,129,0.05), transparent 55%)",
        }}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-8 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl">
            Document attestation and{" "}
            <span className="text-primary">embassy legalization</span> in Nepal
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            For the UAE, Gulf, Europe, Japan and more. We check your document free, then handle
            Ministry of Education, MOFA and embassy steps.
          </p>

          <a
            href={buildWhatsAppUrl(GENERAL_WA_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            {...waTrackProps("home-hero", "free-check")}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-success px-6 py-4 text-base font-bold text-success-foreground shadow-elegant sm:w-fit"
          >
            <MessageCircle className="h-5 w-5" /> Send a photo for a free check
          </a>
          <p className="mt-2 text-sm text-muted-foreground" lang="ne">
            कागजातको फोटो WhatsApp गर्नुहोस्, निःशुल्क जाँच
          </p>
          <nav aria-label="Choose your situation" className="mt-4 grid max-w-xl grid-cols-3 gap-2 text-center text-sm font-semibold">
            <Link to="/destinations" hash="gulf" className={CHOICE}>Going to the Gulf</Link>
            <Link to="/destinations" hash="europe" className={CHOICE}>Going to Europe</Link>
            <Link to="/services/$slug" params={{ slug: "attestation-from-abroad" }} className={CHOICE}>Already abroad</Link>
          </nav>
          <a href="#path-finder" className="mt-3 text-sm font-semibold text-primary underline">
            See the steps for my country
          </a>

          <p className="mt-6 rounded-lg border border-border bg-[var(--surface)] p-3 text-sm text-foreground/80">
            Asked for an "apostille"? Nepal does not issue one. We tell you what is accepted instead.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-5">
            <TrustBadge icon={<MapPin className="h-4 w-4 text-primary" />} label="Kathmandu office" />
            <TrustBadge icon={<Clock className="h-4 w-4 text-primary" />} label="Sun–Fri, 9 AM – 6 PM" />
            <TrustBadge icon={<FileCheck2 className="h-4 w-4 text-success" />} label="Scan sent before originals" />
          </div>
        </div>

        <div id="path-finder" className="scroll-mt-24 lg:pl-4">
          <PathFinder />
          <div ref={reviewsRef} className="mt-6 min-h-[120px] max-w-xl">
            <div id="featurable-6136dad8-628a-4922-b8e3-72af38c79bac" data-featurable-async />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
      {icon}
      <span>{label}</span>
    </div>
  );
}
