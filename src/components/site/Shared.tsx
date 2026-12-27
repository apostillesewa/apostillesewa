import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/contact";
import { waTrackProps } from "@/lib/whatsapp-track";
import type { Video } from "@/lib/videos";

export function WhatsAppButton({ message, page, service, label = "Send a photo for a free check" }: {
  message: string;
  page: string;
  service: string;
  label?: string;
}) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noreferrer"
      {...waTrackProps(page, service)}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-success px-6 py-3.5 text-sm font-bold text-success-foreground shadow-elegant sm:w-fit"
    >
      <MessageCircle className="h-4 w-4" /> {label}
    </a>
  );
}

export function PostLinks({ title, posts }: { title: string; posts: { slug: string; title: string }[] }) {
  if (!posts.length) return null;
  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      <ul className="mt-4 space-y-2">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link to="/blog/$slug" params={{ slug: p.slug }} className="block rounded-xl border border-border bg-card p-4 text-sm font-semibold text-foreground hover:border-primary/30">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function VideoStrip({ videos }: { videos: Video[] }) {
  if (!videos.length) return null;
  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold text-foreground">Watch</h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {videos.map((v) => (
          <li key={v.slug}>
            <Link to="/videos/$slug" params={{ slug: v.slug }} className="block">
              <span className="flex aspect-video justify-center overflow-hidden rounded-lg bg-slate-900">
                <img
                  src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  width={480}
                  height={360}
                  className={`h-full object-cover ${v.vertical ? "aspect-[9/16]" : "w-full"}`}
                />
              </span>
              <span className="mt-2 block text-sm font-semibold text-foreground">{v.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
