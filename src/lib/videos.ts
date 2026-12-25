// HOW TO ADD A VIDEO
// 1. Publish it on YouTube.
// 2. Copy a block below, remove the "//" marks and fill it in.
//    youtubeId is the part after "shorts/" or "watch?v=".
// 3. Commit. The watch page, sitemap entry, video schema and the embed on the
//    matching country and service pages appear automatically.

export type Video = {
  slug: string; // URL: /videos/{slug}
  youtubeId: string;
  title: string;
  description: string;
  uploadDate: string; // e.g. "2027-01-05T10:00:00+05:45"
  duration?: string; // ISO 8601, e.g. "PT58S"
  vertical?: boolean; // true for Shorts
  countries: string[]; // country slugs, e.g. ["uae"]
  services: string[]; // service slugs, e.g. ["mofa-attestation"]
  transcript?: string;
};

export const VIDEOS: Video[] = [
  // {
  //   slug: "uae-attestation-process-nepali",
  //   youtubeId: "",
  //   title: "UAE document attestation process (Nepali)",
  //   description: "How Nepali documents are attested for the UAE.",
  //   uploadDate: "2027-01-05T10:00:00+05:45",
  //   vertical: true,
  //   countries: ["uae"],
  //   services: ["mofa-attestation"],
  //   transcript: "",
  // },
];

const live = () => VIDEOS.filter((v) => v.youtubeId);
export const publishedVideos = live;
export const videosFor = (kind: "countries" | "services", slug: string) =>
  live().filter((v) => v[kind].includes(slug));
