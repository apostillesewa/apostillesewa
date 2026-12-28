import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { trackOrder } from "@/lib/orders.functions";
import { formatOrderDate, statusLabel, statusNepali, type PublicOrder } from "@/lib/orders";
import { pageMeta, pageTitle } from "@/lib/seo";

export const Route = createFileRoute("/track")({
  validateSearch: (s: Record<string, unknown>): { ref?: string } =>
    typeof s.ref === "string" ? { ref: s.ref } : {},
  head: () => {
    const base = pageMeta(
      pageTitle("Track Your Documents"),
      "Check the status of your documents with your Apostille Sewa reference number.",
      "/track",
    );
    return { ...base, meta: [...base.meta, { name: "robots", content: "noindex" }] };
  },
  component: TrackPage,
});

function TrackPage() {
  const { ref: fromLink } = Route.useSearch();
  const find = useServerFn(trackOrder);
  const [ref, setRef] = useState(fromLink ?? "");
  const [order, setOrder] = useState<PublicOrder | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "missing" | "error">("idle");

  const search = async (value: string) => {
    setState("loading");
    setOrder(null);
    try {
      const found = await find({ data: { ref: value } });
      setOrder(found);
      setState(found ? "idle" : "missing");
    } catch {
      setState("error");
    }
  };

  // A link sent on WhatsApp carries the reference, so show the status at once.
  useEffect(() => {
    if (fromLink) search(fromLink);
  }, [fromLink]); // eslint-disable-line react-hooks/exhaustive-deps

  const help = `Hi Apostille Sewa, please update me on my documents. Reference: ${order?.ref ?? ref}`;

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main className="mx-auto max-w-xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Track your documents</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Enter the reference number we sent you.
        </p>
        <p className="text-sm text-muted-foreground">हामीले पठाएको रेफरेन्स नम्बर लेख्नुहोस्।</p>
        <form
          className="mt-5 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (ref.trim()) search(ref);
          }}
        >
          <input
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            aria-label="Reference number"
            placeholder="AS-XXXXXXXX"
            autoCapitalize="characters"
            maxLength={40}
            className="h-12 min-w-0 flex-1 rounded-xl border border-input bg-background px-3.5 text-base uppercase"
          />
          <button
            disabled={state === "loading"}
            className="h-12 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground disabled:opacity-60"
          >
            {state === "loading" ? "Checking…" : "Check · हेर्नुहोस्"}
          </button>
        </form>

        <div aria-live="polite">
          {state === "missing" && (
            <p className="mt-5 text-sm text-foreground">
              We could not find that number. Check it and try again, or ask us on WhatsApp. A new
              number can take a minute to appear.
              <span lang="ne" className="mt-1 block">
                यो नम्बर भेटिएन। नम्बर जाँचेर फेरि प्रयास गर्नुहोस् वा हामीलाई WhatsApp गर्नुहोस्।
                नयाँ नम्बर देखिन एक मिनेट लाग्न सक्छ।
              </span>
            </p>
          )}
          {state === "error" && (
            <p className="mt-5 text-sm text-foreground">
              We could not check just now. Please try again, or ask us on WhatsApp.
              <span lang="ne" className="mt-1 block">
                अहिले हेर्न सकिएन। फेरि प्रयास गर्नुहोस् वा हामीलाई WhatsApp गर्नुहोस्।
              </span>
            </p>
          )}
          {order && (
            <section className="mt-6 rounded-2xl border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">
                {order.ref} · {order.document} · {order.country}
              </p>
              <h2 className="mt-2 text-xl font-bold text-foreground">
                {statusLabel(order.status)}
              </h2>
              <p lang="ne" className="text-base font-semibold text-foreground">
                {statusNepali(order.status)}
              </p>
              {order.note && <p className="mt-2 text-sm text-foreground">{order.note}</p>}
              <h3 className="mt-5 text-sm font-bold text-foreground">History · विवरण</h3>
              <ol className="mt-2 space-y-2">
                {[...order.history].reverse().map((h) => (
                  <li key={h.at} className="flex justify-between gap-3 text-sm">
                    <span className="text-foreground">
                      {statusLabel(h.status)}
                      <span lang="ne" className="block text-muted-foreground">
                        {statusNepali(h.status)}
                      </span>
                    </span>
                    <span className="shrink-0 text-muted-foreground">{formatOrderDate(h.at)}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <div className="mt-6">
          <WhatsAppButton
            message={help}
            page="track"
            service="tracking"
            label="Ask about my documents · सोध्नुहोस्"
          />
        </div>
      </main>
      <Footer />
      <MobileTabBar waMessage={help} />
    </div>
  );
}
