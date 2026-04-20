import Parser from "rss-parser";

const FEED_URL = "https://astyer.substack.com/feed";

export type SubstackPost = {
  title: string;
  link: string;
  pubDate: string;
  snippet: string;
};

export async function getSubstackPosts(
  limit?: number,
): Promise<SubstackPost[]> {
  try {
    const res = await fetch(FEED_URL, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];

    const xml = await res.text();
    const parser = new Parser();
    const feed = await parser.parseString(xml);

    const posts = (feed.items ?? []).map((item) => ({
      title: item.title ?? "",
      link: item.link ?? "",
      pubDate: item.pubDate ?? item.isoDate ?? "",
      snippet: (item.contentSnippet ?? "").slice(0, 240).trim(),
    }));

    return typeof limit === "number" ? posts.slice(0, limit) : posts;
  } catch {
    return [];
  }
}

export function formatPubDate(pubDate: string): string {
  if (!pubDate) return "";
  const d = new Date(pubDate);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
