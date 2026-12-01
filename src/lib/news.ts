import { getCollection } from "astro:content";

export async function publishedNews() {
  const entries = await getCollection("news", ({ data }) => !data.draft);
  const slugs = new Set<string>();
  for (const entry of entries) {
    if (slugs.has(entry.data.slug))
      throw new Error(`Duplicate news slug: ${entry.data.slug}`);
    slugs.add(entry.data.slug);
  }
  return entries.sort(
    (a, b) =>
      b.data.publishedDate.localeCompare(a.data.publishedDate) ||
      a.data.slug.localeCompare(b.data.slug),
  );
}
