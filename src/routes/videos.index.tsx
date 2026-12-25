import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { VideoStrip } from "@/components/site/Shared";
import { publishedVideos } from "@/lib/videos";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/videos/")({
  head: () => {
    const base = pageMeta("Attestation Videos in Nepali | Apostille Sewa", "Short videos on document attestation for Gulf and Europe.", "/videos");
    return publishedVideos().length ? base : { ...base, meta: [...base.meta, { name: "robots", content: "noindex" }] };
  },
  component: () => (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold text-foreground">Attestation videos</h1>
        {publishedVideos().length ? <VideoStrip videos={publishedVideos()} /> : <p className="mt-4 text-muted-foreground">Videos are coming soon.</p>}
      </main>
      <Footer />
    </div>
  ),
});
