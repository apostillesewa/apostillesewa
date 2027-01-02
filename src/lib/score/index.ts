import * as denmark from "./denmark";
import * as germany from "./germany";
import * as lithuania from "./lithuania";
import * as poland from "./poland";
import * as portugal from "./portugal";
import * as romania from "./romania";
import type { CountryCheck } from "./common";

const check = (m: typeof denmark | typeof germany | typeof poland | typeof lithuania | typeof portugal | typeof romania): CountryCheck => ({
  checked: m.CHECKED,
  visibleQuestions: m.visibleQuestions,
  helpFor: m.helpFor,
  assess: m.assess,
});

/** Countries with a live eligibility check. Add the next one here. */
export const CHECKS = {
  denmark: { name: "Denmark", flag: "DK", ...check(denmark) },
  germany: { name: "Germany", flag: "DE", ...check(germany) },
  lithuania: { name: "Lithuania", flag: "LT", ...check(lithuania) },
  poland: { name: "Poland", flag: "PL", ...check(poland) },
  portugal: { name: "Portugal", flag: "PT", ...check(portugal) },
  romania: { name: "Romania", flag: "RO", ...check(romania) },
} as const;

export type CheckSlug = keyof typeof CHECKS;
export const CHECK_SLUGS = Object.keys(CHECKS) as CheckSlug[];
