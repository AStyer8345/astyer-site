import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata = {
  title: "LoanOS — A CRM for mortgage brokers",
  description:
    "Run your pipeline. Don't drown in it. LoanOS is a CRM built by a mortgage broker, for mortgage brokers. Contacts, pipeline, drip campaigns — nothing you don't need.",
};

const pillars = [
  {
    label: "Contacts",
    prompt: "$ ls ./contacts",
    blurb:
      "Your whole database in one place. Borrowers, realtors, past clients. Tags, notes, last touch, next touch. No more scattered spreadsheets.",
    bullets: [
      "One record per human — not one per loan",
      "Linked loans, realtors, referrals",
      "Fast search across everything",
      "Import from Arive, Salesforce, CSV",
    ],
  },
  {
    label: "Pipeline",
    prompt: "$ cat ./pipeline",
    blurb:
      "Every live loan, every stage, every blocker — visible without a meeting. Built the way brokers actually think about their book, not the way LOS vendors think we should.",
    bullets: [
      "Stage-by-stage view (App → Setup → Underwriting → CTC → Closed)",
      "Real-time Arive sync — no double entry",
      "Conditions + tasks inline with the loan",
      "Alerts on stalls, not on everything",
    ],
  },
  {
    label: "Drip Campaigns",
    prompt: "$ run ./drip",
    blurb:
      "Automatic follow-up that doesn't sound automatic. Pre-approval nurtures, DPA-eligibility campaigns, past-client annual check-ins. You write the voice once.",
    bullets: [
      "Campaign templates (PA, DPA, Past Client, Realtor)",
      "Enroll from any contact or pipeline row",
      "Suppression logic (closed deal = off the PA list, automatically)",
      "Logged sends, logged replies, no black box",
    ],
  },
];

const rules = [
  {
    rule: "Only three pillars.",
    why: "Contacts, Pipeline, Drip. Everything else has to earn its spot or get cut. Most CRMs die from feature-sprawl.",
  },
  {
    rule: "Built by a working broker.",
    why: "I eat the same dogfood as every user. If something annoys me for 15 minutes, it gets fixed the same day.",
  },
  {
    rule: "Own your data.",
    why: "Supabase backend. Export anything, anytime. No hostage-taking, no \"enterprise plan\" paywall.",
  },
  {
    rule: "Integrations that exist because we use them.",
    why: "Arive, Outlook, Mailchimp, Zapier, n8n. Not a marketplace of half-built connectors.",
  },
];

export default function LoanOSPage() {
  return (
    <div className="font-mono">
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-20">
        <div className="text-xs text-muted-foreground mb-6">
          <span className="text-foreground">~/adam-styer</span>
          <span> $ </span>
          <span>cat ./loanos/README</span>
        </div>

        <div className="text-xs text-muted-foreground mb-4">// the product</div>

        <h1 className="text-4xl md:text-6xl leading-[1.05] tracking-tight mb-6 text-balance">
          Run your pipeline.
          <br />
          <span className="text-muted-foreground">
            Don&apos;t drown in it.
          </span>
        </h1>

        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mb-10">
          LoanOS is a CRM built by a mortgage broker, for mortgage brokers.
          Contacts, pipeline, drip campaigns. Nothing you don&apos;t need,
          nothing you can&apos;t turn off.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:adam@styermortgage.com?subject=LoanOS%20waitlist"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Join the waitlist →
          </a>
          <Link
            href="/contact"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Book a demo
          </Link>
        </div>
      </section>

      <Separator />

      {/* THREE PILLARS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-2xl mb-2">Three pillars. That&apos;s it.</h2>
        <p className="text-sm text-muted-foreground max-w-2xl mb-12">
          Most CRMs bury you in modules you never open. LoanOS has three. If
          it&apos;s not one of these, it earns its spot or gets cut.
        </p>

        <div className="grid md:grid-cols-3 gap-4">
          {pillars.map((pillar) => (
            <article
              key={pillar.label}
              className="border border-border/60 rounded-lg p-6 bg-card/40"
            >
              <div className="text-xs text-muted-foreground mb-4">
                {pillar.prompt}
              </div>
              <h3 className="text-xl mb-3">{pillar.label}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {pillar.blurb}
              </p>
              <ul className="space-y-2 text-sm">
                {pillar.bullets.map((bullet) => (
                  <li key={bullet}>
                    <span className="text-muted-foreground">— </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <Separator />

      {/* SCREENSHOT PLACEHOLDER */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-xs text-muted-foreground mb-4">// inside the app</div>
        <h2 className="text-2xl mb-10">What it looks like.</h2>
        <div className="aspect-[16/9] border border-border/60 rounded-lg bg-muted/30 grid place-items-center">
          <div className="text-center">
            <div className="text-xs text-muted-foreground mb-2">
              [dashboard screenshot — coming with Phase 2 assets]
            </div>
            <div className="text-sm text-foreground">
              Pipeline view · Contact record · Drip campaign composer
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* RULES */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-xs text-muted-foreground mb-4">// rules of the house</div>
        <h2 className="text-2xl mb-10">How it&apos;s built.</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {rules.map((item) => (
            <div
              key={item.rule}
              className="border-l-2 border-border pl-5 py-1"
            >
              <div className="text-base text-foreground mb-2">{item.rule}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.why}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* WHO IT'S FOR */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-xs text-muted-foreground mb-4">// fit check</div>
        <h2 className="text-2xl mb-10">Who it&apos;s for.</h2>
        <div className="grid md:grid-cols-2 gap-8 text-sm leading-relaxed">
          <div>
            <div className="text-foreground mb-3">✓ If you&apos;re...</div>
            <ul className="space-y-2 text-muted-foreground">
              <li>— A mortgage broker doing 30–200 loans a year</li>
              <li>— Using Arive (or willing to) for origination</li>
              <li>— Tired of rebuilding the same Airtable / Notion setup</li>
              <li>— Willing to tell me when something is broken</li>
            </ul>
          </div>
          <div>
            <div className="text-foreground mb-3">✗ Probably not for you if...</div>
            <ul className="space-y-2 text-muted-foreground">
              <li>— You need a full LOS (use Arive, Encompass, BytePro)</li>
              <li>— You&apos;ve got a 20-person enterprise team</li>
              <li>— You want 50 integrations out of the box</li>
              <li>— You want a vendor you&apos;ll never hear back from</li>
            </ul>
          </div>
        </div>
      </section>

      <Separator />

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <div className="text-xs text-muted-foreground mb-4">
          // $ vercel deploy --invite
        </div>
        <h2 className="text-3xl md:text-4xl mb-6 tracking-tight">
          Early access is open.
        </h2>
        <p className="text-base text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
          I&apos;m onboarding a small group of brokers this spring. If
          that&apos;s you, send a note — I&apos;ll get back the same day.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href="mailto:adam@styermortgage.com?subject=LoanOS%20waitlist"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            adam@styermortgage.com
          </a>
          <a
            href="https://calendly.com/adamstyer/15minutes"
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Book 15 min
          </a>
        </div>
      </section>
    </div>
  );
}
