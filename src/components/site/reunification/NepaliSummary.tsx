import { NEPALI_SUMMARIES } from "@/data/reunificationNepali";

export function NepaliSummary({ slug }: { slug: string }) {
  const points = NEPALI_SUMMARIES[slug];
  if (!points) return null;
  return (
    <section lang="ne" className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
      <div className="max-w-3xl rounded-2xl border border-border bg-card p-5">
        <h2 className="text-xl font-bold text-foreground">नेपालीमा छोटकरी</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          पूरा जानकारी तल अंग्रेजीमा छ। नियम बदलिन सक्छन्, त्यसैले आवेदन दिनु अघि आधिकारिक निकायमा
          पक्का गर्नुहोस्।
        </p>
      </div>
    </section>
  );
}
