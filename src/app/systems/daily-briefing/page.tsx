import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getSystem } from "@/lib/systems";

const sys = getSystem("daily-briefing")!;

export const metadata = {
  title: `${sys.name} — System`,
  description: sys.blurb,
};

export default function DailyBriefingPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">system deep-dive</div>
      <h1 className="text-4xl md:text-5xl leading-[1.1] tracking-tight mb-6">
        {sys.name}
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed mb-8">
        {sys.blurb}
      </p>

      <div className="flex flex-wrap gap-2 mb-10">
        <span className="text-[10px] text-muted-foreground border border-border rounded px-2 py-0.5">
          {sys.stack}
        </span>
        <span className="text-[10px] text-muted-foreground border border-border rounded px-2 py-0.5">
          {sys.metric}
        </span>
      </div>

      <div className="border border-border rounded-lg bg-card p-6 mb-14">
        <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">
          Stack
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm mb-6">
          {sys.stack.split(" · ").flatMap((s, i, arr) => [
            <span key={s} className="font-medium">{s}</span>,
            i < arr.length - 1 ? (
              <span key={`sep-${i}`} className="text-muted-foreground">
                →
              </span>
            ) : null,
          ])}
        </div>
        <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-2">
          Cadence
        </div>
        <div className="text-sm">{sys.metric}</div>
      </div>

      <Separator className="mb-12" />

      <div className="space-y-12 text-base leading-relaxed">
        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">the problem</div>
          <h2 className="text-2xl mb-5">
            Every morning started with the same 20 minutes of catch-up.
          </h2>
          <p className="text-muted-foreground">
            I run four active repos (two businesses, two side projects) plus a
            rolling list of goals. Every morning I&apos;d burn 15–20 minutes
            scanning commits, checking what changed overnight, remembering
            where I left off, and pulling up the right tabs to start real work.
            The cost wasn&apos;t the time — it was the cold start.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">the idea</div>
          <h2 className="text-2xl mb-5">
            Let the machine do the catching-up. Serve me the page.
          </h2>
          <p className="text-muted-foreground">
            Instead of opening four terminals at 6am, a single workflow runs
            before I&apos;m awake, reads the state of every repo plus my goals
            file, and writes an HTML briefing to disk. When I open the laptop,
            it&apos;s already there. Read it in two minutes, start the day with
            context.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">how it&apos;s wired</div>
          <h2 className="text-2xl mb-5">The pipeline.</h2>
          <ol className="space-y-4 pl-0 list-none">
            <li>
              <div className="text-foreground">1. Schedule trigger (n8n, 6am daily)</div>
              <div className="text-sm text-muted-foreground mt-1">
                Wakes the workflow before I do.
              </div>
            </li>
            <li>
              <div className="text-foreground">2. Collect state</div>
              <div className="text-sm text-muted-foreground mt-1">
                Pulls recent commits, open PRs, and TODO.md from each of four
                repos. Reads GOALS.md for the month&apos;s priorities.
              </div>
            </li>
            <li>
              <div className="text-foreground">3. Claude synthesis</div>
              <div className="text-sm text-muted-foreground mt-1">
                Claude reads the raw inputs and drafts an HTML briefing —
                what shipped, what&apos;s blocked, what to tackle first,
                flagged inconsistencies. Not a summary; a working brief.
              </div>
            </li>
            <li>
              <div className="text-foreground">4. Write to disk</div>
              <div className="text-sm text-muted-foreground mt-1">
                Output lands as an HTML file a local server renders at a fixed
                URL. Bookmarked on every device I use.
              </div>
            </li>
            <li>
              <div className="text-foreground">5. Log</div>
              <div className="text-sm text-muted-foreground mt-1">
                Supabase row per run so I can audit what the briefing said on
                any past morning.
              </div>
            </li>
          </ol>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">what made it work</div>
          <h2 className="text-2xl mb-5">The non-obvious parts.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">It reads GOALS.md, not a ticket system.</span>{" "}
              <span className="text-muted-foreground">
                Tickets rot. A flat file I edit weekly stays current.
              </span>
            </li>
            <li>
              <span className="text-foreground">The brief is opinionated.</span>{" "}
              <span className="text-muted-foreground">
                &quot;You said you&apos;d ship X by Friday; here&apos;s what&apos;s blocking.&quot;
                Generic summaries get skipped.
              </span>
            </li>
            <li>
              <span className="text-foreground">It fails visibly.</span>{" "}
              <span className="text-muted-foreground">
                If the workflow errors, the page shows the last good briefing
                plus a red flag. Silent failure is the worst outcome for a
                morning tool.
              </span>
            </li>
            <li>
              <span className="text-foreground">It&apos;s not Slack-ified.</span>{" "}
              <span className="text-muted-foreground">
                Landing as a Slack DM would push it into an inbox I already
                ignore at 6am. A dedicated URL makes it a ritual.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">result</div>
          <h2 className="text-2xl mb-5">
            First hour of the day went from triage to execution.
          </h2>
          <p className="text-muted-foreground">
            The briefing is the most-used tool I&apos;ve built for myself.
            It&apos;s also the template I&apos;ve adapted for consulting
            clients — a gym owner, a venue, a real estate team — each with a
            different input set but the same shape: read the world overnight,
            serve the operator a page in the morning.
          </p>
        </section>
      </div>

      <Separator className="my-16" />

      <div className="flex flex-wrap gap-3">
        <Link
          href="/contact"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Build one like this
        </Link>
        <Link
          href="/systems"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          ← All systems
        </Link>
      </div>
    </article>
  );
}
