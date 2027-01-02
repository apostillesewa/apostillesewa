import { Link } from "@tanstack/react-router";
import { CHECKS, CHECK_SLUGS, type CheckSlug } from "@/lib/score";

export function PoliceNote() {
  return (
    <p className="text-sm text-foreground">
      <strong>Worked or lived in another country for more than 2 years?</strong> A police clearance
      is usually needed from that country as well as from your home country, and both must be
      legalised twice. Ask us which stamps your embassy wants.
    </p>
  );
}

/** Shown under family reunification articles. The button appears when the country has a check. */
export function ScoreBox({ slug }: { slug: string }) {
  const words = slug.split("-");
  const country: CheckSlug | undefined = CHECK_SLUGS.find((c) => words.includes(c));
  return (
    <aside className="mt-8 rounded-2xl border border-primary/30 bg-primary/5 p-5">
      {country && (
        <>
          <p className="text-lg font-bold text-foreground">
            Can your family join you in {CHECKS[country].name}?
          </p>
          <Link
            to="/family-reunification/score"
            search={{ country }}
            className="mb-4 mt-3 inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground"
          >
            Check your score for {CHECKS[country].name}
          </Link>
        </>
      )}
      <PoliceNote />
    </aside>
  );
}
