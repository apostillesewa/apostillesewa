import * as denmark from "./denmark";
import * as france from "./france";
import * as germany from "./germany";
import * as italy from "./italy";
import * as lithuania from "./lithuania";
import * as netherlands from "./netherlands";
import * as poland from "./poland";
import * as portugal from "./portugal";
import * as romania from "./romania";
import * as spain from "./spain";
import { withPolice, type CountryCheck } from "./common";

const check = (m: typeof denmark | typeof france | typeof germany | typeof italy | typeof netherlands | typeof poland | typeof lithuania | typeof portugal | typeof romania | typeof spain): CountryCheck => ({
  checked: m.CHECKED,
  visibleQuestions: m.visibleQuestions,
  helpFor: m.helpFor,
  assess: (a) => withPolice(m.assess(a), a),
});

/** Countries with a live eligibility check. Add the next one here. */
export const CHECKS = {
  denmark: { name: "Denmark", flag: "DK", ...check(denmark) },
  france: { name: "France", flag: "FR", ...check(france) },
  germany: { name: "Germany", flag: "DE", ...check(germany) },
  italy: { name: "Italy", flag: "IT", ...check(italy) },
  lithuania: { name: "Lithuania", flag: "LT", ...check(lithuania) },
  netherlands: { name: "Netherlands", flag: "NL", ...check(netherlands) },
  poland: { name: "Poland", flag: "PL", ...check(poland) },
  portugal: { name: "Portugal", flag: "PT", ...check(portugal) },
  romania: { name: "Romania", flag: "RO", ...check(romania) },
  spain: { name: "Spain", flag: "ES", ...check(spain) },
} as const;

export type CheckSlug = keyof typeof CHECKS;
export const CHECK_SLUGS = Object.keys(CHECKS) as CheckSlug[];
