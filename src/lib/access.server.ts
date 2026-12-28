// Checks the sign-in token that Cloudflare Access issues. Server-only.
// Needs CF_ACCESS_TEAM_DOMAIN and CF_ACCESS_AUD (set in Cloudflare) and ADMIN_EMAILS (wrangler.jsonc).
// Until the first two are set, Cloudflare sign-in is off.

type Claims = { iss?: string; aud?: string | string[]; exp?: number; nbf?: number; email?: string };
type Jwk = JsonWebKey & { kid?: string };

let cache: { url: string; keys: Jwk[]; at: number } | undefined;

const bytes = (part: string) =>
  Uint8Array.from(atob(part.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const json = <T>(part: string) => JSON.parse(new TextDecoder().decode(bytes(part))) as T;

async function publicKeys(url: string, kid: string) {
  const fresh = cache?.url === url && Date.now() - cache.at < 3_600_000;
  if (!fresh || !cache!.keys.some((k) => k.kid === kid)) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Could not load Cloudflare keys");
    cache = { url, keys: ((await res.json()) as { keys: Jwk[] }).keys, at: Date.now() };
  }
  return cache!.keys;
}

/** The token comes in a header on protected pages, and as a cookie on every request. */
function readToken(headers: Headers) {
  const header = headers.get("cf-access-jwt-assertion");
  if (header) return header;
  return headers.get("cookie")?.match(/(?:^|;\s*)CF_Authorization=([^;]+)/)?.[1];
}

/** A cookie travels with requests from other websites too, so only accept our own pages. */
function fromOurSite(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin" || site === "none";
  const origin = request.headers.get("origin");
  return !origin || new URL(origin).host === new URL(request.url).host;
}

/** The signed-in admin's email, or null. Never throws. */
export async function accessEmail(request: Request): Promise<string | null> {
  try {
    const domain = process.env.CF_ACCESS_TEAM_DOMAIN?.trim()
      .replace(/^https?:\/\//, "")
      .replace(/\/+$/, "");
    const audience = process.env.CF_ACCESS_AUD?.trim();
    const token = readToken(request.headers);
    if (!domain || !audience || !token || !fromOurSite(request)) return null;

    const [head, body, signature] = token.split(".");
    const { alg, kid } = json<{ alg: string; kid: string }>(head);
    if (alg !== "RS256") return null;
    const jwk = (await publicKeys(`https://${domain}/cdn-cgi/access/certs`, kid)).find(
      (k) => k.kid === kid,
    );
    if (!jwk) return null;
    const rsa = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
    const key = await crypto.subtle.importKey("jwk", jwk, rsa, false, ["verify"]);
    const signed = new TextEncoder().encode(`${head}.${body}`);
    if (!(await crypto.subtle.verify(rsa, key, bytes(signature), signed))) return null;

    const claims = json<Claims>(body);
    const now = Date.now() / 1000;
    if (claims.iss !== `https://${domain}`) return null;
    if (![claims.aud].flat().includes(audience)) return null;
    if (!claims.exp || claims.exp < now || (claims.nbf && claims.nbf > now + 60)) return null;

    const email = claims.email?.toLowerCase();
    const allowed = (process.env.ADMIN_EMAILS ?? "")
      .toLowerCase()
      .split(",")
      .map((e) => e.trim());
    return email && allowed.includes(email) ? email : null;
  } catch (e) {
    console.warn("Cloudflare sign-in check failed", e);
    return null;
  }
}
