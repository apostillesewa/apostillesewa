// Cloudflare KV lead store. Server-only (never import from client code).
//
// Binding: env.KV  (declared in wrangler.jsonc → kv_namespaces)
// Keys:
//   lead:<ISO time>:<id>   → JSON lead record  (metadata: name, source, status, createdAt)
//   sub:<email>            → JSON newsletter subscriber
// KV list() returns keys in alphabetical order, so the ISO timestamp in the key
// keeps leads in chronological order.

export type KVLike = {
  put(key: string, value: string, opts?: { metadata?: unknown; expirationTtl?: number }): Promise<void>;
  get(key: string): Promise<string | null>;
  delete(key: string): Promise<void>;
  list(opts?: { prefix?: string; limit?: number; cursor?: string }): Promise<{
    keys: { name: string; metadata?: unknown }[];
    list_complete: boolean;
    cursor?: string;
  }>;
};

export type LeadRecord = {
  id: string;
  createdAt: string;
  source: string;
  status: "new" | "in_progress" | "closed";
  name: string;
  email: string | null;
  phone: string | null;
  country: string | null;
  message: string | null;
};

export async function getKV(): Promise<KVLike | null> {
  const g = globalThis as { __cfEnv?: { KV?: KVLike } };
  if (g.__cfEnv?.KV) return g.__cfEnv.KV;
  try {
    const spec = "cloudflare:workers";
    const mod = (await import(/* @vite-ignore */ spec)) as { env?: { KV?: KVLike } };
    return mod.env?.KV ?? null;
  } catch {
    return null; // local dev without bindings
  }
}

export async function saveLead(input: Omit<LeadRecord, "id" | "createdAt" | "status">): Promise<LeadRecord | null> {
  const kv = await getKV();
  if (!kv) return null;
  const createdAt = new Date().toISOString();
  const id = crypto.randomUUID();
  const lead: LeadRecord = { id, createdAt, status: "new", ...input };
  await kv.put(`lead:${createdAt}:${id}`, JSON.stringify(lead), {
    metadata: { name: lead.name.slice(0, 80), source: lead.source, status: lead.status, createdAt },
  });
  return lead;
}

export async function listLeads(limit = 200): Promise<LeadRecord[]> {
  const kv = await getKV();
  if (!kv) return [];
  const names: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await kv.list({ prefix: "lead:", cursor, limit: 1000 });
    names.push(...page.keys.map((k) => k.name));
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  const newest = names.sort().reverse().slice(0, limit);
  const rows = await Promise.all(newest.map((n) => kv.get(n)));
  return rows.flatMap((r) => (r ? [JSON.parse(r) as LeadRecord] : []));
}

export async function setLeadStatus(id: string, status: LeadRecord["status"]): Promise<boolean> {
  const kv = await getKV();
  if (!kv) return false;
  const page = await kv.list({ prefix: "lead:" });
  let cursor: string | undefined;
  let all = page.keys;
  let done = page.list_complete;
  cursor = page.cursor;
  while (!done) {
    const next = await kv.list({ prefix: "lead:", cursor });
    all = all.concat(next.keys);
    done = next.list_complete;
    cursor = next.cursor;
  }
  const key = all.find((k) => k.name.endsWith(`:${id}`))?.name;
  if (!key) return false;
  const raw = await kv.get(key);
  if (!raw) return false;
  const lead = { ...(JSON.parse(raw) as LeadRecord), status };
  await kv.put(key, JSON.stringify(lead), {
    metadata: { name: lead.name.slice(0, 80), source: lead.source, status, createdAt: lead.createdAt },
  });
  return true;
}

export async function saveSubscriber(email: string): Promise<boolean> {
  const kv = await getKV();
  if (!kv) return false;
  const e = email.toLowerCase();
  await kv.put(`sub:${e}`, JSON.stringify({ email: e, createdAt: new Date().toISOString() }));
  return true;
}

export async function listSubscribersKV(): Promise<{ email: string; createdAt: string }[]> {
  const kv = await getKV();
  if (!kv) return [];
  const names: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await kv.list({ prefix: "sub:", cursor, limit: 1000 });
    names.push(...page.keys.map((k) => k.name));
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  const rows = await Promise.all(names.map((n) => kv.get(n)));
  return rows.flatMap((r) => (r ? [JSON.parse(r)] : []));
}
