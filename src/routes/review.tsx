import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { REVIEW_LINKS } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

// Every client sees both choices, whatever their experience was. Google and
// Trustpilot do not allow asking only happy clients.
export const Route = createFileRoute("/review")({
  head: () => {
    const base = pageMeta("Leave a review | Apostille Sewa", "Share your experience with Apostille Sewa on Google or Trustpilot.", "/review");
    return { ...base, meta: [...base.meta, { name: "robots", content: "noindex" }] };
  },
  component: ReviewPage,
});

const choices = [
  { label: "Review us on Google", note: "Needs a Google account (Gmail)", href: REVIEW_LINKS.google },
  { label: "Review us on Trustpilot", note: "Sign in with Google or your email", href: REVIEW_LINKS.trustpilot },
];

function ReviewPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-md px-4 py-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-ink">How was your experience?</h1>
        <p className="mt-3 text-muted-foreground">
          Your honest review helps other Nepalis choose safely. It takes about a minute.
        </p>
        <p className="mt-1 text-sm text-muted-foreground" lang="ne">
          तपाईंको अनुभव लेखिदिनुहोस्। करिब एक मिनेट लाग्छ।
        </p>
        <div className="mt-8 space-y-3">
          {choices.map((c) => (
            <a
              key={c.href}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-3 text-left shadow-elegant transition hover:border-primary"
            >
              <span>
                <span className="block text-base font-bold text-ink">{c.label}</span>
                <span className="block text-xs text-muted-foreground">{c.note}</span>
              </span>
              <ExternalLink className="h-5 w-5 shrink-0 text-primary" aria-hidden />
            </a>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Please do not include passport numbers or other personal details in your review.
        </p>
      </main>
      <Footer />
    </div>
  );
}
