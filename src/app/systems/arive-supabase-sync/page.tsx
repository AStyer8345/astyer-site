import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getSystem } from "@/lib/systems";

const sys = getSystem("arive-supabase-sync")!;

export const metadata = {
  title: `${sys.name} — System`,
  description: sys.blurb,
};

export default function AriveSyncPage() {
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
            LoanOS needed Arive&apos;s data without owning it.
          </h2>
          <p className="text-muted-foreground">
            Arive is the loan origination system — it owns the loan record of
            truth. LoanOS is the CRM I&apos;m building on top — pipeline,
            contacts, drip campaigns. For LoanOS to actually work, it has to
            know about every loan, every status change, in real time. Without
            asking the broker to double-enter anything.
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">the idea</div>
          <h2 className="text-2xl mb-5">
            Two streams. One direction. No polling.
          </h2>
          <p className="text-muted-foreground">
            Arive emits webhooks for two events that matter: a new loan
            getting created, and a loan&apos;s status changing. Two n8n
            workflows listen, normalize the payload, and write to Supabase.
            That&apos;s it. No batch jobs, no nightly syncs, no &quot;why
            isn&apos;t it updated yet?&quot;
          </p>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">flow 1: new loan</div>
          <h2 className="text-2xl mb-5">When a loan is created.</h2>
          <ol className="space-y-4 pl-0 list-none">
            <li>
              <div className="text-foreground">1. Arive webhook fires</div>
              <div className="text-sm text-muted-foreground mt-1">
                On loan creation, Arive POSTs to the n8n webhook URL.
              </div>
            </li>
            <li>
              <div className="text-foreground">2. Normalize</div>
              <div className="text-sm text-muted-foreground mt-1">
                Pull the fields LoanOS cares about — loan ID, borrower(s),
                property, sales price, loan amount, stage, milestone dates,
                LO and processor assignments.
              </div>
            </li>
            <li>
              <div className="text-foreground">3. Upsert to Supabase</div>
              <div className="text-sm text-muted-foreground mt-1">
                Insert the loan row. Link or create the borrower contact
                record. Link the realtor if present.
              </div>
            </li>
            <li>
              <div className="text-foreground">4. Log + ack</div>
              <div className="text-sm text-muted-foreground mt-1">
                Append to a sync log table for auditability. Return 200 to
                Arive so it doesn&apos;t retry.
              </div>
            </li>
          </ol>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">flow 2: status update</div>
          <h2 className="text-2xl mb-5">When a loan&apos;s state changes.</h2>
          <ol className="space-y-4 pl-0 list-none">
            <li>
              <div className="text-foreground">1. Arive status webhook fires</div>
              <div className="text-sm text-muted-foreground mt-1">
                Sends the loan ID + new stage + timestamp.
              </div>
            </li>
            <li>
              <div className="text-foreground">2. Update Supabase loan row</div>
              <div className="text-sm text-muted-foreground mt-1">
                Stage column flipped. Milestone date stamped. Pipeline
                view in LoanOS reflects the change instantly.
              </div>
            </li>
            <li>
              <div className="text-foreground">3. Trigger downstream effects</div>
              <div className="text-sm text-muted-foreground mt-1">
                Some stage transitions (e.g., closed) suppress active drip
                campaigns. Some open new tasks. The status sync is the
                spine other automations hang from.
              </div>
            </li>
          </ol>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">what made it work</div>
          <h2 className="text-2xl mb-5">The non-obvious parts.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">Webhooks, not polling.</span>{" "}
              <span className="text-muted-foreground">
                Polling Arive every 5 minutes would have been &quot;close
                enough.&quot; Webhooks are real-time and cost nothing.
              </span>
            </li>
            <li>
              <span className="text-foreground">Upsert by Arive loan ID.</span>{" "}
              <span className="text-muted-foreground">
                Idempotent. If Arive fires the same webhook twice (it does),
                LoanOS doesn&apos;t end up with duplicate loan rows.
              </span>
            </li>
            <li>
              <span className="text-foreground">Sync log is non-negotiable.</span>{" "}
              <span className="text-muted-foreground">
                Every webhook gets a row whether it succeeded or failed.
                When a loan looks wrong in LoanOS, the log tells me whether
                Arive sent it that way or my workflow corrupted it.
              </span>
            </li>
            <li>
              <span className="text-foreground">One direction, on purpose.</span>{" "}
              <span className="text-muted-foreground">
                LoanOS reads from this sync; it never writes back to Arive.
                Arive stays the source of truth for the loan. No
                two-way-sync conflicts to debug.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">result</div>
          <h2 className="text-2xl mb-5">
            LoanOS feels live without ever touching the LOS.
          </h2>
          <p className="text-muted-foreground">
            Every loan and every stage change shows up in LoanOS within
            seconds of happening in Arive. The broker never types the same
            information twice. And when LoanOS goes to external tenants, the
            same two workflows scale by adding new webhook endpoints — no
            architecture change.
          </p>
        </section>
      </div>

      <Separator className="my-16" />

      <div className="flex flex-wrap gap-3">
        <Link
          href="/contact"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Build a sync like this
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
