import { createFileRoute, Link } from "@tanstack/react-router";
import { TrustLayout, trustHead } from "@/components/site/TrustPage";
import { FEES, FEES_UPDATED, REFUND_TERMS } from "@/lib/company";

export const Route = createFileRoute("/fees")({
  head: () => trustHead("/fees", "Document Attestation Fees in Nepal | Apostille Sewa", "Government charges and service fees for document attestation, shown separately."),
  component: () => (
    <TrustLayout heading="What document attestation costs in Nepal" page="fees">
      {FEES.length === 0 ? (
        <p>Send a photo of your document and ask for a written quote.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-3">Service</th><th className="py-2 pr-3">Government fee</th><th className="py-2 pr-3">Our fee</th><th className="py-2">Usual time</th>
              </tr>
            </thead>
            <tbody>
              {FEES.map((f) => (
                <tr key={f.item} className="border-b border-border">
                  <td className="py-2 pr-3">{f.item}</td><td className="py-2 pr-3">{f.governmentFee}</td><td className="py-2 pr-3">{f.serviceFee}</td><td className="py-2">{f.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p>For any other country or document, send us a message on WhatsApp for the fee.</p>
      {FEES_UPDATED && <p className="text-muted-foreground">Last updated {FEES_UPDATED}.</p>}
      <div>
        <h2 className="text-xl font-bold">How to pay</h2>
        <p className="mt-3">
          Bank account details are on your invoice only.{" "}
          <Link
            to="/blog/$slug"
            params={{ slug: "how-to-pay-apostille-sewa-safely" }}
            className="font-semibold text-primary underline"
          >
            See where we hold accounts and how to pay safely
          </Link>
          .
        </p>
      </div>
      {REFUND_TERMS.length > 0 && (
        <div>
          <h2 className="text-xl font-bold">Refunds</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">{REFUND_TERMS.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      )}
    </TrustLayout>
  ),
});
