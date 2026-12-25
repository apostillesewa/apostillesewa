import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { publishedVideos } from "@/lib/videos";
import { getCountry } from "@/lib/countries";
import { getService } from "@/lib/services";
import { breadcrumbs, jsonLd, pageMeta, pageTitle } from "@/lib/seo";

export const Route = createFileRoute("/videos/$slug")({
  loader: ({ params }) => {
    const video = publishedVideos().find((v) => v.slug === params.slug);
    if (!video) throw notFound();
    return { video };
  },
  head: ({ loaderData }) => {
    const v = loaderData?.video;
    if (!v) return {};
    const path = `/videos/${v.slug}`;
    return {
      ...pageMeta(pageTitle(v.title), v.description, path, "video.other"),
      scripts: [
        jsonLd({
          "@type": "VideoObject",
          name: v.title,
          description: v.description,
          thumbnailUrl: `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`,
          uploadDate: v.uploadDate,
          duration: v.duration,
          embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
          inLanguage: "ne",
          transcript: v.transcript || undefined,
        }),
        breadcrumbs([["Home", "/"], ["Videos", "/videos"], [v.title, path]]),
      ],
    };
  },
  component: VideoPage,
});

function VideoPage() {
  const { video: v } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-foreground">{v.title}</h1>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
          title={v.title}
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className={`mt-4 w-full rounded-xl border-0 ${v.vertical ? "mx-auto aspect-[9/16] max-w-xs" : "aspect-video"}`}
        />
        <p className="mt-4 text-muted-foreground">{v.description}</p>
        <div className="mt-5">
          <WhatsAppButton message={`Hi Apostille Sewa, I watched "${v.title}" and want a free document check.`} page={`video:${v.slug}`} service={v.services[0] ?? "general"} />
        </div>
        <ul className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-primary underline">
          {v.countries.map((c) => getCountry(c) && (
            <li key={c}><Link to="/destinations/$country" params={{ country: c }}>{getCountry(c)!.name} documents</Link></li>
          ))}
          {v.services.map((s) => getService(s) && (
            <li key={s}><Link to="/services/$slug" params={{ slug: s }}>{getService(s)!.title}</Link></li>
          ))}
        </ul>
        {v.transcript && (
          <>
            <h2 className="mt-8 text-lg font-bold text-foreground">Transcript</h2>
            <p className="mt-2 whitespace-pre-line text-sm text-foreground">{v.transcript}</p>
          </>
        )}
      </main>
      <Footer />
      <MobileTabBar />
    </div>
  );
}
