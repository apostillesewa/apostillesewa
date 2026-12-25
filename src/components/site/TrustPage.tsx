import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileTabBar } from "./MobileTabBar";
import { WhatsAppButton } from "./Shared";
import { OFFICE_ADDRESS, REGISTRATION, publishedTrustPages, type TrustPage as Page } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export function trustHead(path: Page["to"], title: string, description: string) {
  const base = pageMeta(title, description, path);
  return publishedTrustPages().some((p) => p.to === path)
    ? base
    : { ...base, meta: [...base.meta, { name: "robots", content: "noindex" }] };
}

export function TrustLayout({ heading, page, children }: { heading: string; page: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{heading}</h1>
        <div className="mt-6 space-y-6 text-sm text-foreground">{children}</div>
        {(REGISTRATION || OFFICE_ADDRESS) && (
          <p className="mt-8 text-sm text-muted-foreground">
            {REGISTRATION && <>Registration no. {REGISTRATION}. </>}{OFFICE_ADDRESS}
          </p>
        )}
        <div className="mt-8">
          <WhatsAppButton message="Hi Apostille Sewa, I want a free document check. Country: ___ Document: ___" page={page} service={page} />
        </div>
      </main>
      <Footer />
      <MobileTabBar />
    </div>
  );
}
