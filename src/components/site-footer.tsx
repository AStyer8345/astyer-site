import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-6xl px-6 py-12 grid gap-8 md:grid-cols-3 text-sm">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">
            Contact
          </div>
          <div className="space-y-1.5">
            <a
              href="mailto:adam@styermortgage.com"
              className="block text-muted-foreground hover:text-foreground transition"
            >
              adam@styermortgage.com
            </a>
            <a
              href="https://calendly.com/adamstyer/15minutes"
              target="_blank"
              rel="noreferrer"
              className="block text-muted-foreground hover:text-foreground transition"
            >
              Book 15 minutes
            </a>
          </div>
        </div>
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">
            Elsewhere
          </div>
          <div className="space-y-1.5">
            <a
              href="https://github.com/AStyer8345"
              target="_blank"
              rel="noreferrer"
              className="block text-muted-foreground hover:text-foreground transition"
            >
              GitHub
            </a>
            <a
              href="https://styermortgage.com"
              target="_blank"
              rel="noreferrer"
              className="block text-muted-foreground hover:text-foreground transition"
            >
              styermortgage.com
            </a>
          </div>
        </div>
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">
            Colophon
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Adam Styer | Mortgage Solutions LP
            <br />
            NMLS #513013 · Austin, TX
            <br />
            Built with Next.js.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-8 text-xs text-muted-foreground flex justify-between">
        <span>© {new Date().getFullYear()} Adam Styer</span>
        <Link href="/" className="hover:text-foreground transition">
          Top
        </Link>
      </div>
    </footer>
  );
}
