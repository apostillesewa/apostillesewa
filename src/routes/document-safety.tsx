import { createFileRoute } from "@tanstack/react-router";
import { TrustLayout, trustHead } from "@/components/site/TrustPage";
import { DOCUMENT_SAFETY } from "@/lib/company";

export const Route = createFileRoute("/document-safety")({
  head: () => trustHead("/document-safety", "How We Protect Original Documents | Apostille Sewa", "What happens to your original documents from handover to return."),
  component: () => (
    <TrustLayout heading="How we protect your original documents" page="document-safety">
      {DOCUMENT_SAFETY.length === 0 ? (
        <p>Ask us how your originals will be handled before you hand them over.</p>
      ) : (
        <ol className="list-decimal space-y-2 pl-5">{DOCUMENT_SAFETY.map((s) => <li key={s}>{s}</li>)}</ol>
      )}
    </TrustLayout>
  ),
});
