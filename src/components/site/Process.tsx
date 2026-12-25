import { MessageCircle, ClipboardList, FileSearch, Truck } from "lucide-react";

const steps = [
  { icon: MessageCircle, title: "Free check", body: "Send a photo of your document on WhatsApp with the destination country." },
  { icon: ClipboardList, title: "Checklist and quote", body: "You get the steps, documents and cost in writing before you pay." },
  { icon: FileSearch, title: "Filing with updates", body: "We handle verification, MOFA and embassy steps and tell you where the file is." },
  { icon: Truck, title: "Scan, then originals", body: "You get a scan first, then collect the originals in Kathmandu or receive them by courier." },
];

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
            How it works
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Four steps from photo to stamped document
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            One contact from the first check to the final return.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="group relative rounded-2xl border border-border bg-card p-7 shadow-elegant transition-all hover:-translate-y-1 hover:border-primary/30"
            >
              <div className="absolute right-6 top-6 text-[42px] font-bold leading-none text-primary/8">
                0{i + 1}
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
