import Link from "next/link";
import { systems } from "@/lib/systems";

export const metadata = {
  title: "Systems — Adam Styer",
  description:
    "Real automations running my business. n8n workflows, Claude skills, dashboards, email pipelines.",
};

export default function SystemsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <div className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
        Systems
      </div>

      <h1 className="text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight mb-6 text-balance">
        The workshop.
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-14">
        Real automations running my business right now. Not demos. Click into
        any one for the n8n graph, the Claude skill, or the data flow.
      </p>

      <ul className="grid md:grid-cols-2 gap-4">
        {systems.map((sys) => {
          const body = (
            <div className="p-6 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-base font-medium">
                    {sys.name}
                    {sys.published && (
                      <span className="text-muted-foreground"> →</span>
                    )}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1">
                    {sys.metric}
                  </div>
                </div>
                {!sys.published && (
                  <div className="font-mono text-[10px] text-muted-foreground border border-border rounded px-2 py-0.5 bg-background shrink-0">
                    deep-dive in progress
                  </div>
                )}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {sys.blurb}
              </p>
              <div className="flex flex-wrap gap-2">
                {sys.stack.split(" · ").map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground border border-border rounded px-2 py-0.5"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          );

          return (
            <li key={sys.slug}>
              {sys.published ? (
                <Link
                  href={`/systems/${sys.slug}`}
                  className="group block border border-border rounded-lg bg-card hover:border-foreground/30 transition"
                >
                  {body}
                </Link>
              ) : (
                <div className="block border border-border rounded-lg bg-card opacity-80">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
