import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getSystem } from "@/lib/systems";

const sys = getSystem("claude-skills-catalog")!;

export const metadata = {
  title: `${sys.name} — System`,
  description: sys.blurb,
};

const sampleSkills = [
  { name: "contract-received", note: "executed purchase contract → email + SF + tasks" },
  { name: "new-application-received", note: "loan app intake → SF contacts + workflow trigger" },
  { name: "pre-approval-email", note: "PA letter → congratulations email draft" },
  { name: "final-cd-email", note: "Closing Disclosure → CD email draft" },
  { name: "refi-intake-email", note: "IFW PDF → refi intake email" },
  { name: "refi-analysis", note: "borrower data → branded multi-page refi PDF" },
  { name: "weekly-rate-update", note: "rate sheet → text + email + landing page" },
  { name: "weekly-newsletter", note: "weekly content + teaser emails" },
  { name: "send-rate-update", note: "rate update via Mailchimp" },
  { name: "review-request-email", note: "post-closing review request" },
  { name: "referral-intro-email", note: "new buyer lead → intro email" },
  { name: "website-lead-followup", note: "inbound web lead → personalized followup" },
];

export default function ClaudeSkillsCatalogPage() {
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
            Every repeated workflow was a tab in my head.
          </h2>
          <p className="text-muted-foreground">
            A mortgage practice has dozens of recurring shapes — new
            application, contract received, pre-approval issued, refi
            intake, closing disclosure, post-close review request. Each one
            has the same flow every time, the same fields, the same email
            templates. I was running them from memory. The cost wasn&apos;t
            the work — it was the cognitive overhead of remembering which
            steps go in which order.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">the idea</div>
          <h2 className="text-2xl mb-5">
            One Claude skill per workflow. Versioned in git.
          </h2>
          <p className="text-muted-foreground">
            Each repeating shape becomes a Claude skill — a markdown file
            with the trigger phrase, the inputs, the outputs, and the
            voice. Skills live in a public GitHub repo. When a workflow
            changes, the skill changes. When something works, it stays.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">what&apos;s in the catalog</div>
          <h2 className="text-2xl mb-5">A sampler.</h2>
          <ul className="space-y-2 text-sm">
            {sampleSkills.map((skill) => (
              <li key={skill.name} className="flex items-baseline gap-3">
                <code className="text-foreground shrink-0">{skill.name}</code>
                <span className="text-muted-foreground">— {skill.note}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground mt-6">
            Plus a dozen more for newsletter content, social posts, IG
            captions, lead followup, contract drafting, and a handful of
            personal/family workflows that aren&apos;t public.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">how skills are built</div>
          <h2 className="text-2xl mb-5">The shape of a skill.</h2>
          <ol className="space-y-4 pl-0 list-none">
            <li>
              <div className="text-foreground">1. Trigger phrase</div>
              <div className="text-sm text-muted-foreground mt-1">
                Plain English I&apos;ll actually say (&quot;contract
                received,&quot; &quot;rate update,&quot; &quot;PA email&quot;).
                Skills only fire on phrases I won&apos;t accidentally trip.
              </div>
            </li>
            <li>
              <div className="text-foreground">2. Inputs section</div>
              <div className="text-sm text-muted-foreground mt-1">
                What the skill needs to do its job — usually a paste
                (PDF, contract text, rate sheet) plus optional context
                (referral source, special instructions).
              </div>
            </li>
            <li>
              <div className="text-foreground">3. Process</div>
              <div className="text-sm text-muted-foreground mt-1">
                Step-by-step instructions for Claude. Field extraction,
                voice rules, output formatting.
              </div>
            </li>
            <li>
              <div className="text-foreground">4. Outputs</div>
              <div className="text-sm text-muted-foreground mt-1">
                Defined deliverables — email drafts, Salesforce updates,
                task lists, rendered HTML. Each output explicit, none
                implied.
              </div>
            </li>
            <li>
              <div className="text-foreground">5. Voice rules</div>
              <div className="text-sm text-muted-foreground mt-1">
                Short sentences. First person. No corporate hedging.
                Faith-driven without being preachy. Same rules every skill
                inherits.
              </div>
            </li>
          </ol>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">what made it work</div>
          <h2 className="text-2xl mb-5">The non-obvious parts.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">Skills replace SOPs, not staff.</span>{" "}
              <span className="text-muted-foreground">
                A skill is a runnable standard operating procedure. Same
                instinct as documentation, but the documentation does the
                work.
              </span>
            </li>
            <li>
              <span className="text-foreground">Public repo on purpose.</span>{" "}
              <span className="text-muted-foreground">
                Other operators can fork and adapt. The pattern is more
                valuable than the secret sauce.
              </span>
            </li>
            <li>
              <span className="text-foreground">Versioned, audited, reviewable.</span>{" "}
              <span className="text-muted-foreground">
                Git history shows every change. When a skill drifts, I
                can see exactly when and why.
              </span>
            </li>
            <li>
              <span className="text-foreground">Skills compose with workflows.</span>{" "}
              <span className="text-muted-foreground">
                A skill writes the email; an n8n workflow files it; a
                Supabase log captures it. Each layer does one job.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">result</div>
          <h2 className="text-2xl mb-5">
            The skill catalog is the operating system.
          </h2>
          <p className="text-muted-foreground">
            15+ skills cover the workflows that used to run in my head and
            get dropped on a busy day. Adding a new one takes an afternoon.
            When I onboard a consulting client, the first deliverable is
            often a starter skill set — three to five workflows, written
            for their voice, deployed inside their Claude setup.
          </p>
        </section>
      </div>

      <Separator className="my-16" />

      <div className="flex flex-wrap gap-3">
        <a
          href="https://github.com/AStyer8345"
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Browse on GitHub →
        </a>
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
