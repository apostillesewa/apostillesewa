import "./lib/error-capture";
import { BLOG_REDIRECTS, PATH_REDIRECTS } from "./lib/redirects";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => ((m as { default?: ServerEntry }).default ?? (m as unknown as ServerEntry)),
    );
  }
  return serverEntryPromise;
}

function brandedErrorResponse(): Response {
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isCatastrophicSsrErrorBody(body: string, responseStatus: number): boolean {
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return false;
  }

  if (!payload || Array.isArray(payload) || typeof payload !== "object") {
    return false;
  }

  const fields = payload as Record<string, unknown>;
  const expectedKeys = new Set(["message", "status", "unhandled"]);
  if (!Object.keys(fields).every((key) => expectedKeys.has(key))) {
    return false;
  }

  return (
    fields.unhandled === true &&
    fields.message === "HTTPError" &&
    (fields.status === undefined || fields.status === responseStatus)
  );
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isCatastrophicSsrErrorBody(body, response.status)) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return brandedErrorResponse();
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    // Make Cloudflare bindings (e.g. env.KV) reachable from server functions.
    (globalThis as { __cfEnv?: unknown }).__cfEnv = env;
    const url = new URL(request.url);
    // Old http:// links go straight to https on the live domain.
    const origin = url.hostname.endsWith("apostillesewa.com") ? `https://${url.host}` : url.origin;
    // One permanent hop for www, http and trailing-slash addresses.
    if (request.method === "GET" || request.method === "HEAD") {
      const live = url.hostname === "apostillesewa.com" || url.hostname === "www.apostillesewa.com";
      const path = url.pathname.replace(/\/+$/, "") || "/";
      const wrongHost = live && (url.protocol === "http:" || url.hostname.startsWith("www."));
      if (wrongHost || (path !== url.pathname && !path.startsWith("//"))) {
        const base = live ? "https://apostillesewa.com" : url.origin;
        return Response.redirect(`${base}${path}${url.search}`, 301);
      }
    }
    const slug = url.pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1];
    const blogTarget = slug ? BLOG_REDIRECTS[slug] : undefined;
    const to = blogTarget
      ? blogTarget.startsWith("/")
        ? blogTarget
        : `/blog/${blogTarget}`
      : PATH_REDIRECTS[url.pathname.replace(/%24/gi, "$").replace(/\/$/, "")];
    if (to) {
      return Response.redirect(`${origin}${to}${url.search}`, 301);
    }
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return brandedErrorResponse();
    }
  },
};
