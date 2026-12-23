import { getCollection, getEntry } from 'astro:content';

export const REPO = 'https://github.com/sheafpack/Sheaf';
export const SPEC = `${REPO}/blob/main/spec/SPEC.md`;
export const SCHEMA = `${REPO}/blob/main/spec/schema/sheaf-0.3.sql`;

export async function newsPosts() {
  const posts = await getCollection('news', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function single<C extends 'home'>(collection: C, id: string) {
  const entry = await getEntry(collection, id);
  if (!entry) throw new Error(`missing ${collection} entry "${id}"`);
  return entry.data;
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
