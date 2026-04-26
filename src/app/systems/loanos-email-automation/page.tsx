import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getSystem } from "@/lib/systems";

const sys = getSystem("loanos-email-automation")!;

export const metadata = {
  title: `${sys.name} — System`,
  description: sys.blurb,
};

export default function LoanOSEmailAutomationPage() {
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
            Drip campaigns die when you can&apos;t see them.
          </h2>
          <p className="text-muted-foreground">
            Most CRMs put automated email behind a wall of dropdowns. You set
            it up, you walk away, and six months later you find out a stale
            campaign has been sending pre-approval nudges to people who
            already closed. Drip is a high-leverage tool that quietly turns
            into a liability the moment you stop watching it.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">the idea</div>
          <h2 className="text-2xl mb-5">
            One screen. Every running campaign. Every suppression.
          </h2>
          <p className="text-muted-foreground">
            The LoanOS Email Automation Dashboard is a single page in the app:
            the active campaigns, who&apos;s enrolled, what&apos;s about to
            send, what got suppressed and why. No tabs, no modals. The whole
            state of the drip system visible at once, every time you open
            LoanOS.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">how it&apos;s wired</div>
          <h2 className="text-2xl mb-5">The pipeline.</h2>
          <ol className="space-y-4 pl-0 list-none">
            <li>
              <div className="text-foreground">1. Campaign definitions</div>
              <div className="text-sm text-muted-foreground mt-1">
                Each drip campaign (Pre-Approval, Down Payment Assistance,
                Past Client) is a row in Supabase with a sequence of
                templated emails and timing rules.
              </div>
            </li>
            <li>
              <div className="text-foreground">2. Enrollment</div>
              <div className="text-sm text-muted-foreground mt-1">
                Contacts get enrolled from the dashboard or via webhook (a
                new pre-approval triggers PA enrollment automatically).
                Enrollment is its own table — auditable, reversible.
              </div>
            </li>
            <li>
              <div className="text-foreground">3. Scheduler (n8n cron)</div>
              <div className="text-sm text-muted-foreground mt-1">
                Every morning the scheduler reads enrollments, figures out
                which sends are due today, and queues them. Suppression
                rules run before the queue (closed loan = off the PA list).
              </div>
            </li>
            <li>
              <div className="text-foreground">4. Send + log</div>
              <div className="text-sm text-muted-foreground mt-1">
                Each email goes through Adam&apos;s sending infrastructure
                (Outlook for personal, Mailchimp for bulk). Every send is
                logged in Supabase with the campaign, contact, template,
                and timestamp.
              </div>
            </li>
            <li>
              <div className="text-foreground">5. Dashboard reads the log</div>
              <div className="text-sm text-muted-foreground mt-1">
                The LoanOS UI is a thin read on top of the same Supabase
                tables. Nothing magical — just an honest view of what&apos;s
                happening.
              </div>
            </li>
          </ol>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">what made it work</div>
          <h2 className="text-2xl mb-5">The non-obvious parts.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">Suppressions are first-class.</span>{" "}
              <span className="text-muted-foreground">
                Every suppression has a row, a reason, and a timestamp. You
                can answer &quot;why didn&apos;t Sarah get the email?&quot;
                in three clicks instead of three days.
              </span>
            </li>
            <li>
              <span className="text-foreground">Sends are previewable.</span>{" "}
              <span className="text-muted-foreground">
                Tomorrow&apos;s queue is visible on the dashboard tonight.
                You can intercept anything that looks wrong before it ships.
              </span>
            </li>
            <li>
              <span className="text-foreground">No black-box vendor.</span>{" "}
              <span className="text-muted-foreground">
                The whole system is Supabase + n8n + the broker&apos;s
                existing email tools. No proprietary &quot;automation
                engine&quot; that&apos;s a ransom risk.
              </span>
            </li>
            <li>
              <span className="text-foreground">Drip = pillar, not feature.</span>{" "}
              <span className="text-muted-foreground">
                In LoanOS, drip is one of three first-class concepts. The
                dashboard treats it that way — top-level navigation, not
                buried in &quot;Automations.&quot;
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">result</div>
          <h2 className="text-2xl mb-5">
            Drip went from &quot;set and pray&quot; to &quot;set and look.&quot;
          </h2>
          <p className="text-muted-foreground">
            The drip pipeline shipped in April 2026. Pre-approval and DPA
            campaigns run in production on my own book. Every send is
            traceable. Every suppression has a reason. When the first
            external tenant onboards, they&apos;ll get the same dashboard on
            day one — not a black box.
          </p>
        </section>
      </div>

      <Separator className="my-16" />

      <div className="flex flex-wrap gap-3">
        <Link
          href="/loanos"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          See LoanOS →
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
