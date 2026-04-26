import Link from "next/link";
import { caseStudies } from "@/lib/work";

export const metadata = {
  title: "Work — Adam Styer",
  description:
    "Case studies: AI operating systems built for small business operators. Rancho Moonrise, Adobe Creek Retreat, Styer Mortgage.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <div className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
        Work
      </div>

      <h1 className="text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight mb-6 text-balance">
        Selected work.
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-14">
        Small businesses I&apos;ve built AI operating systems for. Each case
        study walks through the problem, the approach, the stack, and what
        actually happened.
      </p>

      <ul className="grid gap-4">
        {caseStudies.map((cs) => {
          const content = (
            <>
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-1">
                    {cs.kicker}
                  </div>
                  <div className="text-lg font-medium">
                    {cs.name}
                    {cs.published && (
                      <span className="text-muted-foreground"> →</span>
                    )}
                  </div>
                </div>
                {!cs.published && (
                  <div className="font-mono text-[10px] text-muted-foreground border border-border rounded px-2 py-0.5 bg-background shrink-0">
                    writing in progress
                  </div>
                )}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {cs.blurb}
              </p>
              <div className="flex flex-wrap gap-2">
                {cs.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground border border-border rounded px-2 py-0.5"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </>
          );

          return (
            <li key={cs.slug}>
              {cs.published ? (
                <Link
                  href={`/work/${cs.slug}`}
                  className="group block border border-border rounded-lg p-6 bg-card hover:border-foreground/30 transition"
                >
                  {content}
                </Link>
              ) : (
                <div className="block border border-border rounded-lg p-6 bg-card opacity-80">
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
