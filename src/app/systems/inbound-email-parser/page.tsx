import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getSystem } from "@/lib/systems";

const sys = getSystem("inbound-email-parser")!;

export const metadata = {
  title: `${sys.name} — System`,
  description: sys.blurb,
};

export default function InboundEmailParserPage() {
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
            Email is the universal API I never wanted.
          </h2>
          <p className="text-muted-foreground">
            Forty-plus emails a week from realtors, processors, title
            companies, lenders, automated systems. Most need a small action.
            All need to be remembered. The inbox was the bottleneck — I was
            its triage queue, and the triage queue was me.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">the idea</div>
          <h2 className="text-2xl mb-5">
            Make inbox a webhook. Parse before it lands.
          </h2>
          <p className="text-muted-foreground">
            Every email to my domain hits a pipeline before I see it.
            Cloudflare Email Routing forwards to a Postmark inbound address.
            Postmark POSTs to n8n. n8n hands the body to Claude for
            classification and summary. Everything gets logged to Supabase.
            What needs my eyes shows up in a digest. What doesn&apos;t,
            doesn&apos;t.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">how it&apos;s wired</div>
          <h2 className="text-2xl mb-5">The pipeline.</h2>
          <ol className="space-y-4 pl-0 list-none">
            <li>
              <div className="text-foreground">1. Cloudflare Email Routing</div>
              <div className="text-sm text-muted-foreground mt-1">
                Catch-all on the domain forwards every inbound email to a
                Postmark address. Free, fast, no infrastructure to run.
              </div>
            </li>
            <li>
              <div className="text-foreground">2. Postmark inbound parse</div>
              <div className="text-sm text-muted-foreground mt-1">
                Postmark turns the raw email into a clean JSON payload —
                from, to, subject, plain text body, HTML body, headers,
                attachments. Posts to an n8n webhook.
              </div>
            </li>
            <li>
              <div className="text-foreground">3. n8n triage</div>
              <div className="text-sm text-muted-foreground mt-1">
                First pass is rule-based — known senders, known subject
                patterns, automated systems get routed straight to the log
                table without LLM cost.
              </div>
            </li>
            <li>
              <div className="text-foreground">4. Claude classification</div>
              <div className="text-sm text-muted-foreground mt-1">
                Anything that&apos;s not obviously routable goes to Claude.
                It returns: intent (request / FYI / urgent / spam), one-line
                summary, suggested action, mentioned loan or person if
                detectable.
              </div>
            </li>
            <li>
              <div className="text-foreground">5. Supabase log + route</div>
              <div className="text-sm text-muted-foreground mt-1">
                Every email lands in a logged table linked to the right
                contact and loan. Urgent items create a notification.
                Everything else accumulates for the daily digest.
              </div>
            </li>
          </ol>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">what made it work</div>
          <h2 className="text-2xl mb-5">The non-obvious parts.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">Cloudflare + Postmark splits cost from intelligence.</span>{" "}
              <span className="text-muted-foreground">
                Cloudflare handles 100% of inbound for free; Postmark
                turns the email into structured data; only after that does
                anything billable run.
              </span>
            </li>
            <li>
              <span className="text-foreground">Rule-based triage before the LLM.</span>{" "}
              <span className="text-muted-foreground">
                ~70% of inbound emails get classified by simple rules
                (sender domain, subject pattern). Claude only sees the
                ambiguous 30%.
              </span>
            </li>
            <li>
              <span className="text-foreground">Always-log, never-delete.</span>{" "}
              <span className="text-muted-foreground">
                Every email is in Supabase, even spam. When something turns
                out to matter weeks later, it&apos;s findable.
              </span>
            </li>
            <li>
              <span className="text-foreground">Outlook is still the human inbox.</span>{" "}
              <span className="text-muted-foreground">
                Email still hits Outlook for me to read directly when I
                want. The pipeline doesn&apos;t replace the inbox; it
                replaces the triage tax on the inbox.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">result</div>
          <h2 className="text-2xl mb-5">
            The inbox stopped being the job.
          </h2>
          <p className="text-muted-foreground">
            Forty emails a week still arrive. I look at maybe ten of them
            directly. The rest land in their right places — logged against
            the right loan, summarized in the morning briefing, queued for
            action when an action is actually needed. The compounding effect
            is real: an empty triage queue is what made everything else I
            built possible.
          </p>
        </section>
      </div>

      <Separator className="my-16" />

      <div className="flex flex-wrap gap-3">
        <Link
          href="/contact"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Build one for your inbox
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
