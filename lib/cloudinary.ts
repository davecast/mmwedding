import { createHash } from "node:crypto";

/** Env values pasted into dashboards often carry quotes or spaces; strip them. */
const env = (name: string) => process.env[name]?.trim().replace(/^["']+|["']+$/g, "").trim() || undefined;

export type Photo = { id: string; width: number; height: number };

export function cloudinaryConfig() {
  const cloudName = env("CLOUDINARY_CLOUD_NAME");
  const apiKey = env("CLOUDINARY_API_KEY");
  const apiSecret = env("CLOUDINARY_API_SECRET");
  // Photos are tagged with this name; use a different one locally (e.g. "boda-test") to keep tests off the live gallery.
  const tag = env("CLOUDINARY_FOLDER") ?? "boda";
  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret, tag };
}

/** Cloudinary signature: sha1 of the sorted "key=value" params followed by the API secret. */
export function sign(params: Record<string, string | number>, secret: string) {
  const base = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(base + secret).digest("hex");
}

let cache: { at: number; tag: string; photos: Photo[] } | null = null;

/**
 * The couple's own photos are the ones named gal1, gal2, … in Cloudinary: they always go first,
 * in number order. Guest uploads get random names.
 */
const DEFAULT_PHOTO = /^gal(\d+)$/;

function defaultsFirst(photos: Photo[]) {
  const num = (p: Photo) => Number(DEFAULT_PHOTO.exec(p.id)?.[1] ?? Infinity);
  // Stable sort: guest photos all compare equal, so they stay newest first
  return [...photos].sort((a, b) => (num(a) === num(b) ? 0 : num(a) - num(b)));
}

/** Default photos, then guest photos newest first. Cached briefly: the Admin API has an hourly request limit. */
export async function listPhotos(limit = 500): Promise<Photo[]> {
  const c = cloudinaryConfig();
  if (!c) return [];
  if (cache && cache.tag === c.tag && Date.now() - cache.at < 30_000) return cache.photos;

  const search = async (order: "asc" | "desc", max: number) => {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${c.cloudName}/resources/search`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${c.apiKey}:${c.apiSecret}`).toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expression: `resource_type:image AND tags=${c.tag}`, sort_by: [{ created_at: order }], max_results: max }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Cloudinary search ${res.status}: ${await res.text()}`);
    const data = (await res.json()) as { resources?: { public_id: string; width: number; height: number }[]; next_cursor?: string };
    return { photos: (data.resources ?? []).map((r) => ({ id: r.public_id, width: r.width, height: r.height })), more: Boolean(data.next_cursor) };
  };

  const newest = await search("desc", limit);
  let found = newest.photos;
  if (newest.more) {
    // Past the limit the oldest photos drop off, and the defaults are the oldest: fetch them too
    const seen = new Set(found.map((p) => p.id));
    found = found.concat((await search("asc", 50)).photos.filter((p) => DEFAULT_PHOTO.test(p.id) && !seen.has(p.id)));
  }
  const photos = defaultsFirst(found);
  cache = { at: Date.now(), tag: c.tag, photos };
  return photos;
}
