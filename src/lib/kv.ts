/**
 * Minimal Upstash Redis REST client (no SDK needed).
 * Env vars are set automatically when Upstash is added via the Vercel Marketplace.
 */

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token =
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const kvConfigured = Boolean(url && token);

async function command<T>(args: (string | number)[]): Promise<T | null> {
  if (!url || !token) return null;

  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(args),
  });
  if (!res.ok) throw new Error(`KV ${args[0]} failed: ${res.status}`);

  const data = (await res.json()) as { result: T | null };
  return data.result;
}

export async function kvGet<T>(key: string): Promise<T | null> {
  const raw = await command<string>(["GET", key]);
  return raw ? (JSON.parse(raw) as T) : null;
}

export async function kvSet(
  key: string,
  value: unknown,
  ttlSeconds?: number,
): Promise<void> {
  const args: (string | number)[] = ["SET", key, JSON.stringify(value)];
  if (ttlSeconds) args.push("EX", ttlSeconds);
  await command(args);
}

/** Read and delete in one step (used for one-time OAuth state) */
export async function kvTake<T>(key: string): Promise<T | null> {
  const raw = await command<string>(["GETDEL", key]);
  return raw ? (JSON.parse(raw) as T) : null;
}
