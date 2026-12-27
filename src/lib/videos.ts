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
  {
    slug: "lithuania-police-certificate-legalization",
    youtubeId: "MdNVRkvlDww",
    title: "Lithuania police certificate: new rules, step by step",
    description:
      "The police certificate chain for Nepali students going to Lithuania, through MOFA and the Embassy of Nepal in Berlin. Nepali and English, with English subtitles.",
    uploadDate: "2026-12-12T15:05:18+00:00",
    vertical: true,
    countries: ["lithuania"],
    services: ["pcc-authentication"],
  },
  {
    slug: "nepal-police-certificate-for-lithuania-students",
    youtubeId: "Z4ZQ32GBrAs",
    title: "Nepal police certificate for Lithuania: what students should know",
    description:
      "Why students need a legalised police certificate for Lithuania and the mistakes to avoid.",
    uploadDate: "2026-11-18T07:02:08+00:00",
    countries: ["lithuania"],
    services: [],
  },
  {
    slug: "spain-police-certificate-nepal-bangladesh",
    youtubeId: "wo0m1WjRHrg",
    title: "Legalise a Nepal or Bangladesh police certificate without leaving Spain",
    description:
      "For residents in Spain: how a police certificate from Nepal or Bangladesh is legalised through the Spanish Embassy in New Delhi.",
    uploadDate: "2026-10-02T16:53:05+00:00",
    countries: ["spain"],
    services: ["pcc-authentication"],
  },
  {
    slug: "portugal-police-certificate-legalization",
    youtubeId: "Rgo1vvQvnWM",
    title: "Do you need a legalised police certificate for Portugal?",
    description:
      "The difference between applying for a visa from Nepal and applying to AIMA inside Portugal.",
    uploadDate: "2026-10-02T16:37:59+00:00",
    countries: ["portugal"],
    services: ["pcc-authentication"],
  },
  {
    slug: "denmark-divorce-certificate-legalization",
    youtubeId: "QOBDkUqPu54",
    title: "Legalise a Nepali divorce certificate for Denmark",
    description:
      "How to prepare a Nepali divorce decree for Denmark from abroad. Update: the Embassy of Nepal stamp shown in this video is not required for Denmark. Arrange the Danish Embassy appointment by email.",
    uploadDate: "2026-09-28T01:46:57+00:00",
    countries: ["denmark"],
    services: ["embassy-legalization"],
  },
  {
    slug: "bulgaria-police-certificate-employer-letter",
    youtubeId: "6eN3w6GbG78",
    title: "Bulgaria police certificate: the Embassy now asks for an employer letter",
    description:
      "The Bulgarian Embassy now asks for a signed and stamped letter from your Bulgarian employer, with the applicants' names. In Nepali.",
    uploadDate: "2026-12-26T05:24:57+00:00",
    vertical: true,
    countries: ["bulgaria"],
    services: ["pcc-authentication"],
  },
  {
    slug: "how-to-check-fake-embassy-stamp-police-report",
    youtubeId: "ItQm2cRDVzQ",
    title: "Is the embassy stamp on your police report fake?",
    description:
      "A police report can be genuine while the embassy stamp on it is fake. How to protect yourself. In Nepali.",
    uploadDate: "2026-12-26T05:44:12+00:00",
    vertical: true,
    countries: ["portugal"],
    services: ["pcc-authentication", "document-verification"],
  },
  {
    slug: "mofa-online-attestation-nepal",
    youtubeId: "UK_Y_U6JsZM",
    title: "How to do MOFA online attestation in Nepal",
    description:
      "The online application, fee and appointment at the Department of Consular Services in Kathmandu.",
    uploadDate: "2026-09-07T04:04:39+00:00",
    countries: [],
    services: ["mofa-attestation"],
  },
  {
    slug: "uae-work-visa-police-report",
    youtubeId: "S1zaN2i7BH4",
    title: "UAE work visa: a Nepal police report is not enough",
    description: "The attestation a police clearance needs for a UAE work visa.",
    uploadDate: "2026-12-25T15:48:45+00:00",
    vertical: true,
    countries: ["uae"],
    services: ["pcc-authentication"],
  },
  {
    slug: "uae-visit-visa-from-nepal",
    youtubeId: "-3BehJSbKdM",
    title: "UAE visit visa from Nepal: fee, documents and police report stamp",
    description:
      "The government fee, documents, police report stamp and airport checks. In Nepali.",
    uploadDate: "2026-12-26T04:37:34+00:00",
    countries: ["uae"],
    services: [],
  },
  {
    slug: "uae-family-visa-from-nepal",
    youtubeId: "IXzHPaG6uWI",
    title: "UAE family visa from Nepal: bring your wife, husband or children",
    description: "Who can join, the salary rule, documents and attestation. In Nepali.",
    uploadDate: "2026-12-27T06:41:32+00:00",
    vertical: true,
    countries: ["uae"],
    services: [],
  },
];

const live = () => VIDEOS.filter((v) => v.youtubeId);
export const publishedVideos = live;
export const videosFor = (kind: "countries" | "services", slug: string) =>
  live().filter((v) => v[kind].includes(slug));
