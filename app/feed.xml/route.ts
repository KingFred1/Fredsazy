import { client } from "@/sanity/lib/client";

const escapeXml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

export async function GET() {
  const posts = await client.fetch<Array<{
    title?: string;
    description?: string;
    slug?: string;
    _createdAt?: string;
    _updatedAt?: string;
  }>>(`*[_type == "post" && noIndex != true && !(lower(category) in ["football", "soccer", "sports", "worldcup2026", "world cup 2026"]) && defined(slug.current)] | order(_createdAt desc)[0...50]{
    title,
    description,
    "slug": slug.current,
    _createdAt,
    _updatedAt
  }`);

  const items = (posts || []).map((post) => `
    <item>
      <title>${escapeXml(post.title || "Untitled")}</title>
      <link>https://fredsazy.com/blog/${encodeURIComponent(post.slug || "")}</link>
      <guid isPermaLink="true">https://fredsazy.com/blog/${encodeURIComponent(post.slug || "")}</guid>
      <description>${escapeXml(post.description || "")}</description>
      <pubDate>${new Date(post._updatedAt || post._createdAt || Date.now()).toUTCString()}</pubDate>
    </item>`).join("");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0"><channel>
    <title>Fredsazy</title>
    <link>https://fredsazy.com</link>
    <description>Practical perspectives on technology, software engineering, and product strategy.</description>
    <language>en</language>${items}
  </channel></rss>`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
