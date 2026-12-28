// Fill in once, then print the authority letter and the receipt for the originals.
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  deleteRepresentative,
  listRepresentatives,
  saveRepresentative,
  type Representative,
} from "@/lib/representatives.functions";
import type { Person } from "./ToolButtons";
import { printAuthorityLetter, printDocumentReceipt, type LetterDetails } from "./letters";

const input = "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm";
const button = "rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted";
const primary =
  "rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground disabled:opacity-60";

const OFFICES = [
  "Department of Consular Services, Ministry of Foreign Affairs, Kathmandu",
  "Embassy of Nepal, New Delhi",
];

const EMPTY = {
  customer: "",
  passport: "",
  address: "",
  phone: "",
  documents: "",
  embassy: "",
  validUntil: "",
};
const NO_REP: Representative = { name: "", idType: "Citizenship certificate", idNumber: "" };

export function LettersPanel({ person }: { person?: Person }) {
  const fetchReps = useServerFn(listRepresentatives);
  const saveRep = useServerFn(saveRepresentative);
  const removeRep = useServerFn(deleteRepresentative);
  const qc = useQueryClient();
  const reps = useQuery({ queryKey: ["admin-representatives"], queryFn: () => fetchReps() });
  const put = (list: Representative[]) => qc.setQueryData(["admin-representatives"], list);
  const save = useMutation({ mutationFn: () => saveRep({ data: rep }), onSuccess: put });
  const remove = useMutation({
    mutationFn: (name: string) => removeRep({ data: { name } }),
    onSuccess: put,
  });

  const [form, setForm] = useState({
    ...EMPTY,
    customer: person?.customer ?? "",
    phone: person?.phone ?? "",
    documents: person?.document ?? "",
  });
  const [offices, setOffices] = useState(OFFICES);
  const [rep, setRep] = useState(NO_REP);
  const [message, setMessage] = useState("");

  const details = (): LetterDetails => ({
    ...form,
    offices: [...offices, form.embassy.trim()].filter(Boolean),
    representative: rep,
  });
  const ready = Boolean(form.customer.trim() && form.documents.trim());
  const open = (print: (d: LetterDetails) => boolean) =>
    setMessage(print(details()) ? "" : "Allow pop-ups for this site, then try again.");

  const field = (key: keyof typeof EMPTY, label: string, type = "text", placeholder = "") => (
    <label className="block text-xs font-semibold">
      {label}
      <input
        className={`${input} mt-1 font-normal`}
        type={type}
        value={form[key]}
        placeholder={placeholder}
        maxLength={200}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
    </label>
  );
  const repField = (key: keyof Representative, label: string) => (
    <label className="block text-xs font-semibold">
      {label}
      <input
        className={`${input} mt-1 font-normal`}
        value={rep[key]}
        maxLength={key === "name" ? 120 : key === "idType" ? 40 : 60}
        onChange={(e) => setRep({ ...rep, [key]: e.target.value })}
      />
    </label>
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-bold text-foreground">Customer</h2>
        <p className="text-xs text-muted-foreground">
          Customer details are not saved. Type names exactly as in the passport.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("customer", "Full name")}
          {field("passport", "Passport number")}
          {field("address", "Address")}
          {field("phone", "Phone")}
        </div>
        <label className="block text-xs font-semibold">
          Original documents (one on each line)
          <textarea
            className={`${input} mt-1 font-normal`}
            rows={3}
            maxLength={800}
            value={form.documents}
            placeholder="Birth registration certificate, number ..."
            onChange={(e) => setForm({ ...form, documents: e.target.value })}
          />
        </label>
        <fieldset className="space-y-1">
          <legend className="mb-1 text-xs font-semibold">Offices named in the letter</legend>
          {OFFICES.map((office) => (
            <label key={office} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={offices.includes(office)}
                onChange={(e) =>
                  setOffices(
                    OFFICES.filter((o) => (o === office ? e.target.checked : offices.includes(o))),
                  )
                }
              />
              {office}
            </label>
          ))}
        </fieldset>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("embassy", "Destination embassy (if any)", "text", "Embassy of ..., New Delhi")}
          {field("validUntil", "Valid until (optional)", "date")}
        </div>
      </div>

      <div className="space-y-4 rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-bold text-foreground">Representative</h2>
        {!!reps.data?.length && (
          <div className="flex flex-wrap gap-2">
            {reps.data.map((r) => (
              <span
                key={r.name}
                className="inline-flex overflow-hidden rounded-lg border border-border"
              >
                <button
                  type="button"
                  className="px-3 py-2 text-xs font-semibold hover:bg-muted"
                  onClick={() => setRep(r)}
                >
                  {r.name}
                </button>
                <button
                  type="button"
                  aria-label={`Forget ${r.name}`}
                  className="border-l border-border px-2 text-xs text-muted-foreground hover:bg-muted"
                  onClick={() => {
                    if (confirm(`Forget ${r.name}?`)) remove.mutate(r.name);
                  }}
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="grid gap-3 sm:grid-cols-3">
          {repField("name", "Full name, as on their ID")}
          {repField("idType", "Type of ID")}
          {repField("idNumber", "ID number")}
        </div>
        <button
          type="button"
          className={button}
          disabled={
            save.isPending || !rep.name.trim() || !rep.idNumber.trim() || !rep.idType.trim()
          }
          onClick={() => save.mutate()}
        >
          Remember this person
        </button>
        {(reps.error || save.error || remove.error) && (
          <p className="text-xs text-destructive">
            {(reps.error || save.error || remove.error)?.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className={primary}
          disabled={!ready}
          onClick={() => open(printAuthorityLetter)}
        >
          Print authority letter
        </button>
        <button
          type="button"
          className={button}
          disabled={!ready}
          onClick={() => open(printDocumentReceipt)}
        >
          Print receipt for originals
        </button>
        <span className="text-xs text-muted-foreground" aria-live="polite">
          {message || (!ready && "Enter the customer's name and the documents first.")}
        </span>
      </div>
    </div>
  );
}
