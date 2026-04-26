import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getSystem } from "@/lib/systems";

const sys = getSystem("weekly-rate-update")!;

export const metadata = {
  title: `${sys.name} — System`,
  description: sys.blurb,
};

export default function WeeklyRateUpdatePage() {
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
            Mortgage rates move. Realtors and borrowers want to know.
          </h2>
          <p className="text-muted-foreground">
            Rate updates are one of the most reliable touchpoints a mortgage
            broker has. They&apos;re also one of the most tedious to produce —
            three different audiences (realtors, past clients, prospects),
            three different formats (text, email, web), and a publishing
            cadence that quietly slips the moment work gets busy.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">the idea</div>
          <h2 className="text-2xl mb-5">
            One paste. Three outputs. Realtors, borrowers, the website.
          </h2>
          <p className="text-muted-foreground">
            I open Claude Code, type &quot;rate update,&quot; and paste the
            current rate sheet. Out comes (a) a text-ready version for the
            realtor group thread, (b) a teaser email queued in Mailchimp, and
            (c) a full landing page with the rate table that publishes to
            styermortgage.com. Three formats, one source of truth, two
            minutes of my time.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">how it&apos;s wired</div>
          <h2 className="text-2xl mb-5">The skill.</h2>
          <ol className="space-y-4 pl-0 list-none">
            <li>
              <div className="text-foreground">1. Trigger phrase</div>
              <div className="text-sm text-muted-foreground mt-1">
                &quot;Rate update&quot; or &quot;send rates out&quot; in
                Claude Code activates the skill. I paste the rate table.
              </div>
            </li>
            <li>
              <div className="text-foreground">2. Format A: text version</div>
              <div className="text-sm text-muted-foreground mt-1">
                Concise, paste-ready for the realtor text thread. Hits the
                three rates that move people, no fluff.
              </div>
            </li>
            <li>
              <div className="text-foreground">3. Format B: teaser email (Mailchimp)</div>
              <div className="text-sm text-muted-foreground mt-1">
                Subject line, preview text, body — all drafted in Adam&apos;s
                voice. Posted to Mailchimp as a draft campaign, ready to
                send to the borrower list.
              </div>
            </li>
            <li>
              <div className="text-foreground">4. Format C: landing page</div>
              <div className="text-sm text-muted-foreground mt-1">
                A full page on styermortgage.com with the rate table,
                commentary, and call-to-action. Static HTML, deploys via
                Netlify push.
              </div>
            </li>
            <li>
              <div className="text-foreground">5. Cross-link</div>
              <div className="text-sm text-muted-foreground mt-1">
                The teaser email and text both point at the landing page.
                One clean URL, three audiences arrive.
              </div>
            </li>
          </ol>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">what made it work</div>
          <h2 className="text-2xl mb-5">The non-obvious parts.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">Different voice per channel.</span>{" "}
              <span className="text-muted-foreground">
                The text reads like a friend texting. The email reads like
                a broker who&apos;s done this 1,000 times. The landing page
                reads like a useful reference. Same data, three voices.
              </span>
            </li>
            <li>
              <span className="text-foreground">No &quot;recommendations&quot; on the public page.</span>{" "}
              <span className="text-muted-foreground">
                The landing page presents data, not advice. No &quot;Best
                Option&quot; badges, no lifetime-cost numbers. Compliance-safe,
                and respects the reader&apos;s judgment.
              </span>
            </li>
            <li>
              <span className="text-foreground">Drafts, not auto-sends.</span>{" "}
              <span className="text-muted-foreground">
                Mailchimp campaign lands as a draft. The text gets staged
                in my chat app. Nothing goes out without me looking.
              </span>
            </li>
            <li>
              <span className="text-foreground">Re-runnable.</span>{" "}
              <span className="text-muted-foreground">
                Rate update can run twice in a week if rates move twice.
                The skill doesn&apos;t assume a cadence — that&apos;s a
                human decision.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">result</div>
          <h2 className="text-2xl mb-5">
            Rate updates ship every week without it being &quot;a thing.&quot;
          </h2>
          <p className="text-muted-foreground">
            What used to be a 90-minute Friday block now happens in two
            minutes. The realtors I work with see rates from me before they
            see them from anyone else. The website ranks for current
            mortgage rate searches. The borrower list stays warm. None of
            that requires me to remember to do it — just to glance at rates
            and decide it&apos;s time.
          </p>
        </section>
      </div>

      <Separator className="my-16" />

      <div className="flex flex-wrap gap-3">
        <Link
          href="/contact"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Build one for your shop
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
