import { useState } from "react";
import { SITE_URL } from "@/lib/contact";
import { track } from "@/lib/analytics";
import { CHECKS, type CheckSlug } from "@/lib/score";

/** Lets a visitor send the check to someone else. The message never includes their own result. */
export function ShareCheck({ country }: { country: CheckSlug }) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE_URL}/family-reunification/score?country=${country}`;
  const text = `Can your family join you in ${CHECKS[country].name}? Free 2-minute check from Apostille Sewa:`;
  const button = "inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-card px-4 text-sm font-bold text-foreground";

  return (
    <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4">
      <h3 className="font-bold text-foreground">Know someone waiting for their family?</h3>
      <p className="mt-1 text-sm text-foreground">Send them this check. Your answers and result are not shared.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <a
          className={button}
          href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
          target="_blank"
          rel="noreferrer"
          onClick={() => track("share", { method: "whatsapp", item_id: `eligibility_${country}` })}
        >
          Share on WhatsApp
        </a>
        <button
          type="button"
          className={button}
          onClick={() =>
            navigator.clipboard.writeText(url).then(() => {
              setCopied(true);
              track("share", { method: "copy", item_id: `eligibility_${country}` });
            })
          }
        >
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
