// Builds a ready-to-send list of documents from what the website already says.
// Staff can change the message before sending it.
import { useState } from "react";
import { ITEM_NEPALI } from "@/data/checklistNepali";
import { DOCUMENT_PAGES } from "@/data/documents";
import * as austria from "@/data/reunificationAustria";
import * as belgium from "@/data/reunificationBelgium";
import * as bulgaria from "@/data/reunificationBulgaria";
import * as czech from "@/data/reunificationCzech";
import * as denmark from "@/data/reunificationDenmark";
import * as estonia from "@/data/reunificationEstonia";
import * as finland from "@/data/reunificationFinland";
import * as france from "@/data/reunificationFrance";
import * as germany from "@/data/reunificationGermany";
import * as greece from "@/data/reunificationGreece";
import * as hungary from "@/data/reunificationHungary";
import * as iceland from "@/data/reunificationIceland";
import * as italy from "@/data/reunificationItaly";
import * as latvia from "@/data/reunificationLatvia";
import * as liechtenstein from "@/data/reunificationLiechtenstein";
import * as lithuania from "@/data/reunificationLithuania";
import * as luxembourg from "@/data/reunificationLuxembourg";
import * as netherlands from "@/data/reunificationNetherlands";
import * as norway from "@/data/reunificationNorway";
import * as slovakia from "@/data/reunificationSlovakia";
import * as spain from "@/data/reunificationSpain";
import * as sweden from "@/data/reunificationSweden";
import * as switzerland from "@/data/reunificationSwitzerland";
import * as serbia from "@/data/reunificationSerbia";
import * as bosnia from "@/data/reunificationBosnia";
import * as malaysia from "@/data/reunificationMalaysia";
import * as japan from "@/data/reunificationJapan";
import * as croatia from "@/data/reunificationCroatia";
import { TRACKS } from "@/data/reunificationMalta";
import * as mexico from "@/data/reunificationMexico";
import * as poland from "@/data/reunificationPoland";
import * as portugal from "@/data/reunificationPortugal";
import * as romania from "@/data/reunificationRomania";
import * as slovenia from "@/data/reunificationSlovenia";
import * as uae from "@/data/reunificationUae";
import { PHONE_DISPLAY, SITE_URL } from "@/lib/contact";
import { whatsappDigits } from "@/lib/review-request";
import type { Person } from "./ToolButtons";

const input = "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm";
const button = "rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted";

type Item = { text: string; detail?: string };
type Visa = { label: string; slug: string; sponsor: Item[]; applicant: Item[] };

const visa = (label: string, slug: string, data: { SPONSOR: Item[]; APPLICANT: Item[] }): Visa => ({
  label,
  slug,
  sponsor: data.SPONSOR,
  applicant: data.APPLICANT,
});

const VISAS: Visa[] = [
  visa("Austria", "austria", austria),
  visa("Belgium", "belgium", belgium),
  visa("Bulgaria", "bulgaria", bulgaria),
  visa("Czech Republic", "czech-republic", czech),
  visa("Denmark", "denmark", denmark),
  visa("Estonia", "estonia", estonia),
  visa("Finland", "finland", finland),
  visa("France", "france", france),
  visa("Germany", "germany", germany),
  visa("Greece", "greece", greece),
  visa("Hungary", "hungary", hungary),
  visa("Iceland", "iceland", iceland),
  visa("Italy", "italy", italy),
  visa("Latvia", "latvia", latvia),
  visa("Liechtenstein", "liechtenstein", liechtenstein),
  visa("Lithuania", "lithuania", lithuania),
  visa("Luxembourg", "luxembourg", luxembourg),
  visa("Netherlands", "netherlands", netherlands),
  visa("Norway", "norway", norway),
  visa("Slovakia", "slovakia", slovakia),
  visa("Spain", "spain", spain),
  visa("Sweden", "sweden", sweden),
  visa("Switzerland", "switzerland", switzerland),
  visa("Serbia", "serbia", serbia),
  visa("Bosnia and Herzegovina", "bosnia-and-herzegovina", bosnia),
  visa("Malaysia", "malaysia", malaysia),
  visa("Japan", "japan", japan),
  visa("Croatia", "croatia", croatia),
  ...TRACKS.map((t) => ({
    label: `Malta (sponsor is ${t.id === "eu" ? "an EU citizen" : "not an EU citizen"})`,
    slug: "malta",
    sponsor: t.sponsor,
    applicant: t.applicant,
  })),
  visa("Mexico", "mexico", mexico),
  visa("Poland", "poland", poland),
  visa("Portugal", "portugal", portugal),
  visa("Romania", "romania", romania),
  visa("Slovenia", "slovenia", slovenia),
  visa("United Arab Emirates", "uae", uae),
];

/** What to hand us for each kind of paper. */
const BRING: Record<string, { en: string; ne: string }> = {
  "police-clearance-certificate": {
    en: "Police certificate from Nepal Police (we can guide you to apply online)",
    ne: "नेपाल प्रहरीको प्रहरी रिपोर्ट (अनलाइन आवेदन दिन हामी सहयोग गर्छौं)",
  },
  "marriage-and-divorce-certificate": {
    en: "Original marriage or divorce certificate. Names and dates must match the passports",
    ne: "सक्कल विवाह दर्ता वा सम्बन्ध विच्छेद प्रमाणपत्र। नाम र मिति राहदानीसँग मिल्नुपर्छ",
  },
  "birth-certificate": {
    en: "Original birth registration certificate. Names and dates must match the passports",
    ne: "सक्कल जन्मदर्ता प्रमाणपत्र। नाम र मिति राहदानीसँग मिल्नुपर्छ",
  },
  "education-certificates": {
    en: "Original certificates and transcripts, not laminated",
    ne: "सक्कल प्रमाणपत्र र ट्रान्सक्रिप्ट (लेमिनेसन नगरिएको)",
  },
  "power-of-attorney-and-affidavit": {
    en: "Your power of attorney or affidavit. Ask us about the wording before you sign",
    ne: "अधिकृत वारेसनामा वा शपथपत्र। हस्ताक्षर गर्नु अघि व्यहोराबारे हामीलाई सोध्नुहोस्",
  },
  "commercial-documents": {
    en: "Original company documents and an authorisation letter for the person filing",
    ne: "कम्पनीका सक्कल कागजात र काम गर्ने व्यक्तिलाई अख्तियारी पत्र",
  },
};

const COUNTRIES = [
  ...new Map(DOCUMENT_PAGES.flatMap((d) => d.countries).map((c) => [c.slug, c.name])),
].sort((a, b) => a[1].localeCompare(b[1]));

/** Picks the matching choices from free text on a request or order. */
const KEYWORDS: [string, RegExp][] = [
  ["police-clearance-certificate", /police|pcc/i],
  ["marriage-and-divorce-certificate", /marriage|divorce/i],
  ["birth-certificate", /birth/i],
  ["education-certificates", /degree|diploma|school|academic|education|transcript/i],
  ["power-of-attorney-and-affidavit", /attorney|affidavit/i],
  ["commercial-documents", /company|commercial/i],
];

function countrySlug(name: string) {
  const wanted = name.trim().toLowerCase();
  return (
    COUNTRIES.find(([slug, label]) => slug === wanted || label.toLowerCase() === wanted)?.[0] ?? ""
  );
}

type Options = {
  kind: "attest" | "visa";
  customer: string;
  country: string;
  documents: string[];
  visaIndex: number;
  sponsor: boolean;
  applicant: boolean;
  nepali: boolean;
  details: boolean;
};

function compose(o: Options) {
  const ne = (text: string) => (o.nepali && text ? [text] : []);
  const lines = [`Namaste${o.customer.trim() ? ` ${o.customer.trim()}` : ""}!`];

  if (o.kind === "attest") {
    const chosen = DOCUMENT_PAGES.filter((d) => o.documents.includes(d.slug));
    const name = COUNTRIES.find(([slug]) => slug === o.country)?.[1];
    if (!chosen.length || !name) return "";
    lines.push("", `Documents for ${name}`, ...ne("चाहिने कागजातहरू"), "");
    chosen.forEach((d, i) => {
      lines.push(`${i + 1}. ${BRING[d.slug]?.en ?? d.name}`);
      lines.push(...ne(BRING[d.slug]?.ne ?? ""));
      const route = d.countries.find((c) => c.slug === o.country)?.route;
      lines.push(`Route: ${route ?? "We will confirm the route for you."}`, "");
    });
    lines.push(
      "Also bring a copy of your passport.",
      ...ne("राहदानीको प्रतिलिपि पनि ल्याउनुहोस्।"),
    );
  } else {
    const v = VISAS[o.visaIndex];
    if (!v || (!o.sponsor && !o.applicant)) return "";
    lines.push("", `Family visa checklist: ${v.label}`, ...ne("परिवार भिसाका कागजातको सूची"));
    const list = (title: string, nepali: string, items: Item[]) => {
      lines.push("", title, ...ne(nepali));
      items.forEach((item, i) => {
        lines.push(`${i + 1}. ${item.text}`);
        lines.push(...ne(ITEM_NEPALI[item.text] ?? ""));
        if (o.details && item.detail) lines.push(`(${item.detail})`);
      });
    };
    if (o.applicant) list("For the person applying:", "आवेदन दिने व्यक्तिका लागि:", v.applicant);
    if (o.sponsor) list("For the sponsor abroad:", "विदेशमा रहेको स्पोन्सरका लागि:", v.sponsor);
    lines.push("", `Full guide: ${SITE_URL}/family-reunification/${v.slug}`);
  }

  lines.push(
    "",
    "Rules can change. Please confirm with us before you pay or send originals.",
    ...ne("नियम बदलिन सक्छन्। पैसा तिर्नु वा सक्कल कागजात पठाउनु अघि हामीसँग पक्का गर्नुहोस्।"),
    "",
    `Apostille Sewa, ${PHONE_DISPLAY}`,
  );
  return lines.join("\n");
}

export function ChecklistPanel({ person }: { person?: Person }) {
  const [options, setOptions] = useState<Options>({
    kind: "attest",
    customer: person?.customer ?? "",
    country: countrySlug(person?.country ?? ""),
    documents: KEYWORDS.filter(([, words]) => words.test(person?.document ?? "")).map(
      ([slug]) => slug,
    ),
    visaIndex: -1,
    sponsor: false,
    applicant: true,
    nepali: true,
    details: true,
  });
  const [phone, setPhone] = useState(person?.phone ?? "");
  // Staff edits are kept until a choice above changes.
  const [edited, setEdited] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const set = (next: Partial<Options>) => {
    setOptions({ ...options, ...next });
    setEdited(null);
    setStatus("");
  };
  const message = edited ?? compose(options);
  const digits = whatsappDigits(phone);
  const url = `https://wa.me/${digits ?? ""}?text=${encodeURIComponent(message)}`;
  // Very long links can arrive cut off or fail to open.
  const tooLong = url.length > 6000;

  const check = (label: string, checked: boolean, onChange: (value: boolean) => void) => (
    <label key={label} className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4 rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-bold text-foreground">Document checklist</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-semibold">
            Customer name
            <input
              className={`${input} mt-1 font-normal`}
              value={options.customer}
              maxLength={60}
              onChange={(e) => set({ customer: e.target.value })}
            />
          </label>
          <label className="block text-xs font-semibold">
            Customer WhatsApp
            <input
              className={`${input} mt-1 font-normal`}
              value={phone}
              maxLength={30}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>
        </div>
        <label className="block text-xs font-semibold">
          What does the customer need?
          <select
            className={`${input} mt-1 font-normal`}
            value={options.kind}
            onChange={(e) => set({ kind: e.target.value as Options["kind"] })}
          >
            <option value="attest">Document attestation</option>
            <option value="visa">Family visa</option>
          </select>
        </label>

        {options.kind === "attest" ? (
          <>
            <label className="block text-xs font-semibold">
              Destination country
              <select
                className={`${input} mt-1 font-normal`}
                value={options.country}
                onChange={(e) => set({ country: e.target.value })}
              >
                <option value="">Choose a country</option>
                {COUNTRIES.map(([slug, name]) => (
                  <option key={slug} value={slug}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <fieldset className="space-y-1">
              <legend className="mb-1 text-xs font-semibold">Documents</legend>
              {DOCUMENT_PAGES.map((d) =>
                check(d.name, options.documents.includes(d.slug), (on) =>
                  set({
                    documents: on
                      ? [...options.documents, d.slug]
                      : options.documents.filter((s) => s !== d.slug),
                  }),
                ),
              )}
            </fieldset>
          </>
        ) : (
          <>
            <label className="block text-xs font-semibold">
              Family visa for
              <select
                className={`${input} mt-1 font-normal`}
                value={options.visaIndex}
                onChange={(e) => set({ visaIndex: Number(e.target.value) })}
              >
                <option value={-1}>Choose a country</option>
                {VISAS.map((v, i) => (
                  <option key={v.label} value={i}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
            <p className="text-xs text-muted-foreground">
              Except where marked, these lists are for a sponsor who is not an EU citizen.
            </p>
            <div className="space-y-1">
              {check("List for the person applying", options.applicant, (applicant) =>
                set({ applicant }),
              )}
              {check("List for the sponsor abroad", options.sponsor, (sponsor) => set({ sponsor }))}
              {check("Include explanations (English)", options.details, (details) =>
                set({ details }),
              )}
            </div>
          </>
        )}
        {check("Include Nepali", options.nepali, (nepali) => set({ nepali }))}
      </div>

      <div className="space-y-3 rounded-xl border border-border bg-card p-5">
        <label className="block text-xs font-semibold">
          Message (you can change it before sending)
          <textarea
            className={`${input} mt-1 font-normal`}
            rows={22}
            value={message}
            placeholder="Choose a country and what the customer needs."
            onChange={(e) => {
              setEdited(e.target.value);
              setStatus("");
            }}
          />
        </label>
        {message && (
          <div className="flex flex-wrap items-center gap-2">
            {!tooLong && (
              <a
                className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
                target="_blank"
                rel="noreferrer"
                href={url}
              >
                Send on WhatsApp
              </a>
            )}
            <button
              type="button"
              className={button}
              onClick={() =>
                navigator.clipboard.writeText(message).then(
                  () => setStatus("Copied. Paste it into WhatsApp."),
                  () => setStatus("Could not copy. Select the text and copy it."),
                )
              }
            >
              Copy message
            </button>
            <span className="text-xs text-muted-foreground" aria-live="polite">
              {status ||
                (tooLong
                  ? "This is too long to send by link. Press Copy message, then paste it into WhatsApp."
                  : !digits && "No full number entered, so WhatsApp will ask who to send it to.")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
