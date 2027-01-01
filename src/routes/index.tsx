import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { Header } from "@/components/site/Header";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { Hero } from "@/components/site/Hero";
import { AuthorityStrip } from "@/components/site/AuthorityStrip";
import { Process } from "@/components/site/Process";
import { Destinations } from "@/components/site/Destinations";
import { ScreeningCTA } from "@/components/site/ScreeningCTA";
import { Footer } from "@/components/site/Footer";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { HomeVisaSupport } from "@/components/site/VisaSupport";
import { LatestArticles } from "@/components/site/LatestArticles";
import { NepalisAbroad } from "@/components/site/NepalisAbroad";
import { HomeCourtMarriage } from "@/components/site/HomeCourtMarriage";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nepal Document Attestation & Legalization | Apostille Sewa" },
      {
        name: "description",
        content:
          "MOFA, UAE and embassy attestation from Kathmandu or from abroad. WhatsApp a photo of your document for a free check before you pay.",
      },
      { property: "og:title", content: "Nepal Document Attestation & Legalization | Apostille Sewa" },
      { property: "og:url", content: "https://apostillesewa.com/" },
      { property: "og:image", content: "https://apostillesewa.com/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://apostillesewa.com/" }],
  }),
  component: Index,
});

function Index() {
  const hash = useRouterState({ select: (s) => s.location.hash });
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.replace(/^#/, ""));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">

      <Header />
      <main>
        <Hero />
        <AuthorityStrip />
        <Process />
        <Destinations />
        <HomeCourtMarriage />
        <HomeVisaSupport />
        <NepalisAbroad />
        <ScreeningCTA />

        <LatestArticles />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileTabBar />
    </div>
  );
}
