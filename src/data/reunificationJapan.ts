// Japan guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  dep: {
    label: "Immigration Services Agency: Dependent status (Japanese)",
    url: "https://www.moj.go.jp/isa/applications/status/dependent.html",
  },
  stat: {
    label: "Immigration Services Agency: all residence statuses",
    url: "https://www.moj.go.jp/isa/applications/status/index.html",
  },
  tb: { label: "Japan Pre-Entry Tuberculosis Screening", url: "https://jpets.mhlw.go.jp/" },
  emb: {
    label: "Embassy of Japan in Nepal: visa information",
    url: "https://www.np.emb-japan.go.jp/itpr_en/visa.html",
  },
  fee: {
    label: "Visa Application Centre Nepal: revised fees",
    url: "https://visa.vfsglobal.com/npl/en/jpn/news/revision-of-visa-fees",
  },
  vfs: {
    label: "Visa Application Centre Kathmandu: long stay with COE",
    url: "https://visa.vfsglobal.com/one-pager/Japan/Nepal/english/pdf/long-stay-with-COE.pdf",
  },
  mofa: {
    label: "Japan Foreign Ministry: Dependent visa",
    url: "https://www.mofa.go.jp/j_info/visit/visa/long/visa9.html",
  },
};

export const ALERT = {
  title: "Check two things before you start",
  body: "Specified Skilled Worker (i) and Technical Intern Training holders cannot bring family on the Dependent status. And Nepali applicants need a TB clearance certificate from a designated clinic before the Certificate of Eligibility is filed.",
  source: S.tb,
};

export const PROCESS = [
  {
    step: "Check the sponsor's status",
    detail: "It decides whether family can come.",
  },
  {
    step: "Do the TB screening",
    detail: "At a designated clinic in Nepal.",
  },
  {
    step: "Send papers to Japan",
    detail: "Certificates with Japanese translations.",
  },
  {
    step: "Sponsor applies for the COE",
    detail: "Certificate of Eligibility, at a regional immigration office in Japan.",
  },
  {
    step: "COE is sent to Nepal",
    detail: "Check names and passport number.",
  },
  {
    step: "Apply for the visa",
    detail: "At the Japan Visa Application Centre in Kathmandu.",
  },
  {
    step: "Travel before the dates end",
    detail: "Get your residence card on arrival or afterwards.",
  },
];

export const SPONSOR = [
  {
    text: "Who can sponsor a Dependent",
    detail:
      "Most work statuses, Specified Skilled Worker (ii) and students. Japanese nationals and permanent residents use a spouse or child status.",
  },
  {
    text: "COE application",
    detail: "Form and photo of the applicant, filed in Japan.",
  },
  {
    text: "Family proof",
    detail: "Marriage or birth certificate, or a Japanese family register record.",
  },
  {
    text: "Residence card or passport",
    detail: "A copy.",
  },
  {
    text: "Job proof",
    detail: "Certificate of employment or business permit.",
  },
  {
    text: "Income proof",
    detail: "Resident tax and tax payment certificates for one year.",
  },
  {
    text: "Students",
    detail: "Bank balance or scholarship certificate in the sponsor's name.",
  },
];

export const APPLICANT = [
  {
    text: "TB clearance certificate",
    detail: "From a designated clinic, before the COE is filed.",
  },
  {
    text: "Certificates",
    detail: "Marriage or birth certificate with a Japanese translation.",
  },
  {
    text: "Visa form",
    detail: "One per person, printed on both sides, with your own contact number.",
  },
  {
    text: "Passport",
    detail: "At least one blank page, plus three copies of the photo page.",
  },
  {
    text: "Photo",
    detail: "45 x 35 mm, white background, taken in the last 6 months.",
  },
  {
    text: "COE",
    detail: "The original and a copy, both sides.",
  },
  {
    text: "Minors",
    detail: "A parent or legal representative signs and writes the relationship.",
  },
];

export const SOURCES = [S.dep, S.vfs, S.tb];

export const CIVIL_STEPS = [
  {
    step: "Ward or issuing office",
    detail: "Issues the certificate. Ask for an English version where possible.",
  },
  {
    step: "Japanese translation",
    detail: "The Immigration Services Agency asks for one with foreign-language papers.",
  },
  {
    step: "Attestation, if asked",
    detail:
      "The published list does not ask for embassy legalisation. Ask your sponsor or the immigration office if they want MOFA attestation.",
  },
  {
    step: "Send to your sponsor",
    detail: "Keep copies of everything.",
  },
];

export const CIVIL_SOURCE = [S.dep, S.emb];

export const INCOME: [string, string][] = [
  ["Sponsor's income", "No fixed figure on the Dependent page. It must cover the family"],
  ["Visa fee, single entry", "NPR 13,890"],
  ["Visa fee, multiple entry", "NPR 27,780"],
  ["Centre service charge", "Extra. Check before you pay"],
  ["Visa processing", "6 working days, longer if checked further"],
  ["Extra costs", "TB screening, translation and flights"],
];

export const INCOME_SOURCE = [S.fee, S.vfs, S.dep];

export const VISIT = [
  "A short visit does not need a COE. It uses the Visiting Relatives and Friends checklist.",
  "Your relative in Japan sends invitation and guarantee papers.",
  "A visit visa is not a Dependent visa. Do not plan to live or work on it.",
];

export const VISIT_SOURCE = [S.emb];

export const OFFICIAL_FORMS = [
  {
    label: "COE application form (Japan side)",
    url: "https://www.moj.go.jp/isa/content/930004048.pdf",
  },
  {
    label: "COE document check sheet for Dependent (Japanese)",
    url: "https://www.moj.go.jp/isa/content/001404137.pdf",
  },
  {
    label: "Visa application form",
    url: "https://www.mofa.go.jp/files/000124525.pdf",
  },
  {
    label: "Kathmandu checklist: long stay with COE",
    url: "https://visa.vfsglobal.com/one-pager/Japan/Nepal/english/pdf/long-stay-with-COE.pdf",
  },
  {
    label: "Kathmandu checklist: long-term stay",
    url: "https://visa.vfsglobal.com/one-pager/japan/nepal/english/pdf/long-term-stay-student-employment-dependent-and-other.pdf",
  },
  {
    label: "Kathmandu checklist: visiting relatives and friends",
    url: "https://visa.vfsglobal.com/one-pager/Japan/Nepal/english/pdf/Visiting-Relatives-and-friends.pdf",
  },
  {
    label: "Embassy of Japan in Nepal: visa information",
    url: "https://www.np.emb-japan.go.jp/itpr_en/visa.html",
  },
  {
    label: "TB screening clinics and rules",
    url: "https://jpets.mhlw.go.jp/",
  },
];

export const VERIFY = [
  "That the sponsor's status allows family.",
  "The TB certificate is still valid when the COE is filed.",
  "The COE and visa dates. Do not let the COE expire.",
  "The current visa fee and service charge.",
  "Whether any certificate needs attestation.",
];
