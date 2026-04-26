import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getSystem } from "@/lib/systems";

const sys = getSystem("contract-received")!;

export const metadata = {
  title: `${sys.name} — System`,
  description: sys.blurb,
};

export default function ContractReceivedPage() {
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
            A new contract used to cost me 30 minutes of admin.
          </h2>
          <p className="text-muted-foreground">
            Every executed purchase contract triggers the same shape of work.
            Read the contract, pull the names, addresses, dates, sales price,
            financing terms. Update the loan in the LOS. Send a reply-all to
            the agent and listing agent. Update Salesforce. Add tasks for the
            processor. Schedule the milestone reminders. It&apos;s 30 minutes
            of mostly-mechanical work that has to happen the same day or the
            file goes cold.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">the idea</div>
          <h2 className="text-2xl mb-5">
            Paste the contract. Get back the work.
          </h2>
          <p className="text-muted-foreground">
            I open Claude Code, type &quot;contract received,&quot; and paste
            the executed PDF. Claude runs the skill, extracts every field,
            and generates three artifacts: a fully-written reply-all email
            ready to send, a Salesforce update ready to post, and a checklist
            of follow-up tasks. I read, tweak, send. The 30 minutes becomes
            three.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">how it&apos;s wired</div>
          <h2 className="text-2xl mb-5">The skill.</h2>
          <ol className="space-y-4 pl-0 list-none">
            <li>
              <div className="text-foreground">1. Trigger phrase</div>
              <div className="text-sm text-muted-foreground mt-1">
                &quot;Contract received&quot; in Claude Code activates the
                skill. Adam pastes the PDF; Claude reads it.
              </div>
            </li>
            <li>
              <div className="text-foreground">2. Field extraction</div>
              <div className="text-sm text-muted-foreground mt-1">
                The skill pulls 20+ fields: borrower(s), property, sales
                price, earnest money, financing type, key dates (option,
                closing), agents on both sides, title company.
              </div>
            </li>
            <li>
              <div className="text-foreground">3. Reply-all email draft</div>
              <div className="text-sm text-muted-foreground mt-1">
                Generates a professional intro email to the buyer&apos;s
                agent, listing agent, and title contact. Adam&apos;s voice,
                not LLM-corporate. Includes loan-side timing and the next
                three things he needs from each party.
              </div>
            </li>
            <li>
              <div className="text-foreground">4. Salesforce updates</div>
              <div className="text-sm text-muted-foreground mt-1">
                Output formatted for direct paste into the Salesforce contact
                record — sales price, key dates, agent info, lead source if
                applicable. Defaults pulled from Adam&apos;s standing rules
                (Account Name, Group, Stage).
              </div>
            </li>
            <li>
              <div className="text-foreground">5. Outlook draft via Zapier</div>
              <div className="text-sm text-muted-foreground mt-1">
                The reply-all gets dropped straight into Adam&apos;s Outlook
                drafts folder via a Zapier webhook. He opens, scans, sends.
              </div>
            </li>
          </ol>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">what made it work</div>
          <h2 className="text-2xl mb-5">The non-obvious parts.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">The skill is opinionated about voice.</span>{" "}
              <span className="text-muted-foreground">
                The email reads like Adam wrote it — short sentences,
                first-person, no hedging. Generic LLM tone would get
                rewritten every time.
              </span>
            </li>
            <li>
              <span className="text-foreground">Defaults beat optionality.</span>{" "}
              <span className="text-muted-foreground">
                Salesforce field defaults are baked into the skill (Database,
                Client, Lead, Realtor Referral). Adam never types them again.
              </span>
            </li>
            <li>
              <span className="text-foreground">Drafts, not auto-sends.</span>{" "}
              <span className="text-muted-foreground">
                The email lands as a draft, not a sent message. Adam reads it
                first. Cost: 30 seconds. Benefit: never sends an email he
                wouldn&apos;t send.
              </span>
            </li>
            <li>
              <span className="text-foreground">The Zapier hop is dumb on purpose.</span>{" "}
              <span className="text-muted-foreground">
                One webhook → one Outlook draft. No branching, no logic. If
                Outlook ever breaks, the rest of the system still works.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">result</div>
          <h2 className="text-2xl mb-5">
            Same-day contract turnaround, every time.
          </h2>
          <p className="text-muted-foreground">
            New contracts get acknowledged within an hour of execution, the
            file gets set up correctly the first time, and the loan starts
            warm instead of behind. The skill runs 60–80 times a year and is
            one of the highest-ROI things I&apos;ve ever built for myself.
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
