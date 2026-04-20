import Link from "next/link";
import { systems } from "@/lib/systems";

export const metadata = {
  title: "Systems — Adam Styer",
  description:
    "The workshop. Real automations running my business right now — n8n workflows, Claude skills, dashboards, email pipelines.",
};

export default function SystemsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 font-mono">
      <div className="text-xs text-muted-foreground mb-6">
        <span className="text-foreground">~/adam-styer</span>
        <span> $ </span>
        <span>ls ./systems</span>
      </div>

      <div className="text-xs text-muted-foreground mb-3">// live systems gallery</div>
      <h1 className="text-4xl md:text-5xl leading-[1.1] tracking-tight mb-6">
        The workshop.
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-14">
        Real automations running my business right now. Not demos. Click into
        any one to see the n8n graph, the Claude skill, or the data flow.
      </p>

      <ul className="grid md:grid-cols-2 gap-4">
        {systems.map((sys) => {
          const body = (
            <>
              <div className="aspect-[16/9] bg-muted/30 border-b border-border/60 grid place-items-center relative">
                <div className="text-xs text-muted-foreground">
                  [screenshot placeholder]
                </div>
                <div className="absolute top-3 left-3 text-[10px] text-muted-foreground border border-border/60 rounded px-2 py-0.5 bg-background/60">
                  {sys.stack}
                </div>
                {!sys.published && (
                  <div className="absolute top-3 right-3 text-[10px] text-muted-foreground border border-border/60 rounded px-2 py-0.5 bg-background/60">
                    deep-dive in progress
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-base">
                    {sys.name}
                    {sys.published && (
                      <span className="text-muted-foreground"> →</span>
                    )}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {sys.metric}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {sys.blurb}
                </p>
              </div>
            </>
          );

          return (
            <li key={sys.slug}>
              {sys.published ? (
                <Link
                  href={`/systems/${sys.slug}`}
                  className="group block border border-border/60 rounded-lg bg-card/40 hover:bg-card/80 hover:border-border transition overflow-hidden"
                >
                  {body}
                </Link>
              ) : (
                <div className="block border border-border/60 rounded-lg bg-card/20 overflow-hidden opacity-80">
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
