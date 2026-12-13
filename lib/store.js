// Tiny JSON store on a private Vercel Blob store.
import { put, get, list } from '@vercel/blob';

export async function saveJSON(path, data) {
  await put(path, JSON.stringify(data), {
    access: 'private', contentType: 'application/json',
    addRandomSuffix: false, allowOverwrite: true,
  });
}

export async function readJSON(path) {
  try {
    const r = await get(path, { access: 'private', useCache: false });
    if (!r) return null;
    return JSON.parse(await new Response(r.stream).text());
  } catch { return null; }
}

export async function listPaths(prefix) {
  const out = []; let cursor;
  do {
    const r = await list({ prefix, cursor });
    out.push(...r.blobs.map(b => b.pathname));
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out;
}

export const validId = id => typeof id === 'string' && /^[a-z0-9]{16,40}$/.test(id);
