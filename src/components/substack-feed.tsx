import { getSubstackPosts, formatPubDate } from "@/lib/substack";

type Props = {
  limit?: number;
  emptyMessage?: React.ReactNode;
};

export async function SubstackFeed({ limit, emptyMessage }: Props) {
  const posts = await getSubstackPosts(limit);

  if (posts.length === 0) {
    return (
      <div className="border border-border/60 rounded-lg p-6 bg-card/40 font-mono text-sm text-muted-foreground">
        <div className="text-xs text-muted-foreground mb-2">
          // feed unavailable
        </div>
        <div className="leading-relaxed">
          {emptyMessage ?? (
            <>
              Couldn&apos;t reach the Substack feed right now. Head over to{" "}
              <a
                href="https://astyer.substack.com"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-foreground"
              >
                astyer.substack.com
              </a>{" "}
              directly.
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <ul className="space-y-3 font-mono">
      {posts.map((post) => (
        <li key={post.link}>
          <a
            href={post.link}
            target="_blank"
            rel="noreferrer"
            className="group block border border-border/60 rounded-lg p-5 bg-card/40 hover:bg-card/80 hover:border-border transition"
          >
            <div className="flex items-start justify-between gap-4 mb-2">
              <div className="text-base text-foreground group-hover:underline underline-offset-4">
                {post.title}
              </div>
              <div className="text-[10px] text-muted-foreground shrink-0 pt-1">
                {formatPubDate(post.pubDate)}
              </div>
            </div>
            {post.snippet && (
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                {post.snippet}
              </p>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
