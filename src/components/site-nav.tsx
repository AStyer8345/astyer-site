import Link from "next/link";

const links = [
  { href: "/work", label: "Work" },
  { href: "/systems", label: "Systems" },
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header className="border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70 sticky top-0 z-50">
      <nav className="mx-auto max-w-6xl px-6 py-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <Link
          href="/"
          className="text-sm font-medium tracking-tight hover:opacity-80 transition"
        >
          Adam Styer
        </Link>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:gap-x-6">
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
