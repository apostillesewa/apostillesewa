// "Checklist" and "Letters" buttons that carry a customer's details to those screens.

export type Person = { customer: string; phone: string; country: string; document: string };
export type Tool = "checklist" | "letters";
export type OpenTool = (tool: Tool, person: Person) => void;

/** A website request, turned into customer details. */
export const personFrom = (r: {
  name: string;
  phone: string | null;
  country: string | null;
  message: string | null;
}): Person => ({
  customer: r.name,
  phone: r.phone ?? "",
  country: r.country ?? "",
  // Country-page quote requests end with "Document: ...".
  document: (r.message?.match(/Document: (.+)$/)?.[1] ?? "")
    .replace("To be confirmed", "")
    .slice(0, 60),
});

export function ToolButtons({
  person,
  onOpen,
  className,
}: {
  person: Person;
  onOpen: OpenTool;
  className: string;
}) {
  return (
    <>
      <button type="button" className={className} onClick={() => onOpen("checklist", person)}>
        Checklist
      </button>
      <button type="button" className={className} onClick={() => onOpen("letters", person)}>
        Letters
      </button>
    </>
  );
}
