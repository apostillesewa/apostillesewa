import { createFileRoute } from "@tanstack/react-router";
import { TrustLayout, trustHead } from "@/components/site/TrustPage";
import { TEAM } from "@/lib/company";
import { SITE_URL } from "@/lib/contact";
import { jsonLd } from "@/lib/seo";

export const Route = createFileRoute("/our-team")({
  head: () => ({
    ...trustHead("/our-team", "Who Checks Your Documents | Apostille Sewa", "The people at Apostille Sewa who check and handle document files."),
    scripts: TEAM.map((m) => jsonLd({ "@type": "Person", name: m.name, jobTitle: m.role, worksFor: { "@id": `${SITE_URL}/#business` } })),
  }),
  component: () => (
    <TrustLayout heading="The people who check your file" page="our-team">
      {TEAM.length === 0 ? (
        <p>Ask us who will handle your file.</p>
      ) : (
        <ul className="space-y-4">
          {TEAM.map((m) => (
            <li key={m.name} className="flex gap-4 rounded-xl border border-border bg-card p-4">
              {m.photo && <img src={m.photo} alt={m.name} width={64} height={64} loading="lazy" className="h-16 w-16 rounded-full object-cover" />}
              <div>
                <h2 className="font-bold">{m.name}</h2>
                <p className="text-muted-foreground">{m.role}</p>
                {m.experience && <p>{m.experience}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </TrustLayout>
  ),
});
