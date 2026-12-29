// Loads one country's guide data only when the visitor picks that country.
type Line = { text: string; detail?: string };
export type GuideData = {
  CHECKED: string;
  ALERT?: { title: string; body: string };
  SPONSOR?: Line[];
  APPLICANT?: Line[];
};

export const GUIDE_DATA: Record<string, () => Promise<GuideData>> = {
  austria: () => import("@/data/reunificationAustria"),
  belgium: () => import("@/data/reunificationBelgium"),
  "bosnia-and-herzegovina": () => import("@/data/reunificationBosnia"),
  bulgaria: () => import("@/data/reunificationBulgaria"),
  croatia: () => import("@/data/reunificationCroatia"),
  "czech-republic": () => import("@/data/reunificationCzech"),
  denmark: () => import("@/data/reunificationDenmark"),
  estonia: () => import("@/data/reunificationEstonia"),
  finland: () => import("@/data/reunificationFinland"),
  france: () => import("@/data/reunificationFrance"),
  germany: () => import("@/data/reunificationGermany"),
  greece: () => import("@/data/reunificationGreece"),
  hungary: () => import("@/data/reunificationHungary"),
  iceland: () => import("@/data/reunificationIceland"),
  italy: () => import("@/data/reunificationItaly"),
  japan: () => import("@/data/reunificationJapan"),
  latvia: () => import("@/data/reunificationLatvia"),
  liechtenstein: () => import("@/data/reunificationLiechtenstein"),
  lithuania: () => import("@/data/reunificationLithuania"),
  luxembourg: () => import("@/data/reunificationLuxembourg"),
  malaysia: () => import("@/data/reunificationMalaysia"),
  mexico: () => import("@/data/reunificationMexico"),
  netherlands: () => import("@/data/reunificationNetherlands"),
  norway: () => import("@/data/reunificationNorway"),
  poland: () => import("@/data/reunificationPoland"),
  portugal: () => import("@/data/reunificationPortugal"),
  romania: () => import("@/data/reunificationRomania"),
  serbia: () => import("@/data/reunificationSerbia"),
  slovakia: () => import("@/data/reunificationSlovakia"),
  slovenia: () => import("@/data/reunificationSlovenia"),
  spain: () => import("@/data/reunificationSpain"),
  sweden: () => import("@/data/reunificationSweden"),
  switzerland: () => import("@/data/reunificationSwitzerland"),
  uae: () => import("@/data/reunificationUae"),
};
