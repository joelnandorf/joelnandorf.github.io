import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection } from 'astro:content';

export async function getExperiments() {
  const all = await getCollection(
    'experiments',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('sv-SE', { year: 'numeric', month: 'short' });
}

/** Läser bredd och höjd ur en PNG i public/, så att bilden kan reservera plats. */
export function imageSize(
  src: string,
): { width: number; height: number } | undefined {
  try {
    const buf = readFileSync(join(process.cwd(), 'public', src));
    const isPng = buf.readUInt32BE(0) === 0x89504e47;
    if (!isPng) return undefined;
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  } catch {
    return undefined;
  }
}
