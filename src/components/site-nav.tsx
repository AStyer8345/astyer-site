import Link from "next/link";

const links = [
  { href: "/work", label: "work" },
  { href: "/systems", label: "systems" },
  { href: "/loanos", label: "loanos" },
  { href: "/writing", label: "writing" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
];

export function SiteNav() {
  return (
    <header className="border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="text-sm font-mono tracking-tight hover:opacity-80 transition"
        >
          <span className="text-muted-foreground">~/</span>
          <span className="text-foreground">adam-styer</span>
          <span className="text-muted-foreground"> $ </span>
          <span className="text-foreground animate-pulse">_</span>
        </Link>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-mono">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
