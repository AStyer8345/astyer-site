import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-6xl px-6 py-10 grid gap-8 md:grid-cols-3 text-sm font-mono">
        <div>
          <div className="text-muted-foreground text-xs mb-2">// contact</div>
          <div className="space-y-1">
            <a
              href="mailto:adam@styermortgage.com"
              className="block hover:text-foreground text-muted-foreground transition"
            >
              adam@styermortgage.com
            </a>
            <a
              href="https://calendly.com/adamstyer/15minutes"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-foreground text-muted-foreground transition"
            >
              calendly / 15 min
            </a>
          </div>
        </div>
        <div>
          <div className="text-muted-foreground text-xs mb-2">// elsewhere</div>
          <div className="space-y-1">
            <a
              href="https://astyer.substack.com"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-foreground text-muted-foreground transition"
            >
              substack
            </a>
            <a
              href="https://github.com/AStyer8345"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-foreground text-muted-foreground transition"
            >
              github
            </a>
            <a
              href="https://styermortgage.com"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-foreground text-muted-foreground transition"
            >
              styermortgage.com
            </a>
          </div>
        </div>
        <div>
          <div className="text-muted-foreground text-xs mb-2">// colophon</div>
          <p className="text-muted-foreground leading-relaxed">
            Adam Styer | Mortgage Solutions LP
            <br />
            NMLS #513013 · Austin, TX
            <br />
            Built with Next.js & shipped from a desk in Northwest Hills.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-8 text-xs text-muted-foreground font-mono flex justify-between">
        <span>© {new Date().getFullYear()} Adam Styer</span>
        <Link href="/" className="hover:text-foreground transition">
          ↑ top
        </Link>
      </div>
    </footer>
  );
}
