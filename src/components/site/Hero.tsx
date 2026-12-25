import { useEffect, useRef } from "react";
import { MessageCircle, MapPin, Clock, FileCheck2, Plane, Globe2, Home, Star } from "lucide-react";
import { PROOF, REVIEW_LINKS } from "@/lib/company";
import { buildWhatsAppUrl, GENERAL_WA_MESSAGE } from "@/lib/contact";
import { waTrackProps } from "@/lib/whatsapp-track";
import { Link } from "@tanstack/react-router";
import { PathFinder } from "./PathFinder";

const CHOICE = "flex min-h-[4.5rem] flex-col items-center justify-center gap-1.5 rounded-xl border border-ink/15 bg-card px-2 py-2.5 text-[13px] font-bold leading-tight text-ink shadow-elegant transition hover:border-primary hover:bg-primary/5 active:bg-primary/10 sm:text-sm [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-primary";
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
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-7 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-16">
        <div className="flex flex-col lg:pt-6">
          <div className="mb-4 flex flex-wrap gap-2">
            {PROOF.googleRating && PROOF.googleReviews && (
              <a href={PROOF.reviewsUrl} target="_blank" rel="noreferrer" className={RATING_PILL}>
                <GoogleG />
                <span>{PROOF.googleRating}</span>
                <Stars rating={Number(PROOF.googleRating)} />
                <span className="font-semibold">{PROOF.googleReviews} Google reviews</span>
              </a>
            )}
            {PROOF.trustpilotRating && PROOF.trustpilotReviews && (
              <a href={REVIEW_LINKS.trustpilotProfile} target="_blank" rel="noreferrer" className={RATING_PILL}>
                <Star className="h-4 w-4 shrink-0 fill-[#00b67a] text-[#00b67a]" aria-hidden />
                <span>{PROOF.trustpilotRating}</span>
                <span className="font-semibold">Trustpilot, {PROOF.trustpilotReviews} reviews</span>
              </a>
            )}
          </div>
          <h1 className="text-[2rem] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
            Document attestation and{" "}
            <span className="underline decoration-primary/40 decoration-[0.09em] underline-offset-[0.14em] [text-decoration-skip-ink:none]">
              embassy legalization
            </span>{" "}
            in Nepal
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            For the UAE, Gulf, Europe, Japan and more. We check your document free, then handle
            Ministry of Education, MOFA and embassy steps.
          </p>

          <a
            href={buildWhatsAppUrl(GENERAL_WA_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            {...waTrackProps("home-hero", "free-check")}
            className="mt-6 flex min-h-[3.75rem] w-full max-w-xl items-center justify-center gap-2.5 rounded-xl bg-success px-5 py-3 text-center text-[1.05rem] font-bold text-success-foreground shadow-[0_10px_24px_-12px_rgba(4,120,87,0.7)] transition hover:-translate-y-0.5 hover:bg-success-hover active:translate-y-0"
          >
            <MessageCircle className="h-5 w-5 shrink-0" /> Send a photo for a free check
          </a>
          <p className="mt-2.5 max-w-xl text-center text-[13px] font-semibold text-ink">
            Free check · No payment needed · Checked by a person
          </p>
          {PROOF.replyTime && <p className="max-w-xl text-center text-[13px] text-muted-foreground">{PROOF.replyTime}</p>}
          <p className="mt-1 max-w-xl text-center text-sm text-muted-foreground" lang="ne">
            कागजातको फोटो WhatsApp गर्नुहोस्, निःशुल्क जाँच
          </p>

          <nav aria-label="Choose your situation" className="mt-5 grid max-w-xl grid-cols-3 gap-2.5 text-center">
            <Link to="/destinations" hash="gulf" className={CHOICE}><Plane aria-hidden />Going to the Gulf</Link>
            <Link to="/destinations" hash="europe" className={CHOICE}><Globe2 aria-hidden />Going to Europe</Link>
            <Link to="/services/$slug" params={{ slug: "attestation-from-abroad" }} className={CHOICE}><Home aria-hidden />Already abroad</Link>
          </nav>
          <a href="#path-finder" className="mt-2 inline-flex min-h-11 items-center self-start text-sm font-semibold text-primary underline underline-offset-4">
            See the steps for my country
          </a>

          <div className="mt-3 flex max-w-xl flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-border pt-4">
            <TrustBadge icon={<MapPin className="h-4 w-4 text-primary" />} label="Kathmandu office" />
            <TrustBadge icon={<Clock className="h-4 w-4 text-primary" />} label="Sun–Fri, 9 AM – 6 PM" />
            <TrustBadge icon={<FileCheck2 className="h-4 w-4 text-success" />} label="Scan sent before originals" />
          </div>
          <p className="mt-4 max-w-xl rounded-xl border border-border bg-surface p-3.5 text-sm text-ink/80">
            Asked for an "apostille"? Nepal does not issue one. We tell you what is accepted instead.
          </p>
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

const RATING_PILL =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-ink shadow-elegant transition hover:border-primary";

function Stars({ rating }: { rating: number }) {
  const row = (tone: string) => (
    <span className={`flex w-max ${tone}`}>
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 shrink-0 fill-current" />)}
    </span>
  );
  return (
    <span aria-hidden className="relative inline-block">
      {row("text-border")}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(rating / 5) * 100}%` }}>
        {row("text-amber-400")}
      </span>
    </span>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-4 w-4 shrink-0" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.4-4.1 6.9-10.2 6.9-17.700z" />
      <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.700s.3-3.200.8-4.700l-7.9-6.1C1 16.5 0 20.1 0 24s1 7.500 2.6 10.800l7.9-6.100z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.800l-7.7-6c-2.1 1.400-4.9 2.300-8.2 2.300-6.300 0-11.6-4.1-13.5-9.800l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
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
