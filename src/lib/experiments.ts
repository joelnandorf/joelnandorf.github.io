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
