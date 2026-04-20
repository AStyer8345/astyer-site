import { Separator } from "@/components/ui/separator";

export const metadata = {
  title: "About — Adam Styer",
  description:
    "Mortgage broker since 2017, 1,000+ loans closed. Replaced my admin team with AI in 2026. Building LoanOS and consulting for small businesses.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 font-mono">
      <div className="text-xs text-muted-foreground mb-6">
        <span className="text-foreground">~/adam-styer</span>
        <span> $ </span>
        <span>cat about.md</span>
      </div>

      <h1 className="text-4xl md:text-5xl leading-[1.1] tracking-tight mb-10">
        Mortgage broker by trade.
        <br />
        <span className="text-muted-foreground">
          Systems builder by obsession.
        </span>
      </h1>

      <div className="space-y-8 text-base leading-relaxed">
        <section>
          <div className="text-xs text-muted-foreground mb-3">// who</div>
          <p>
            I&apos;m Adam Styer. I run an independent mortgage brokerage in
            Austin, TX — Adam Styer | Mortgage Solutions LP, NMLS #513013.
            Licensed since 2017. Over 1,000 loans closed. Blue-collar ethic,
            faith-driven, 10 years sober.
          </p>
        </section>

        <Separator />

        <section>
          <div className="text-xs text-muted-foreground mb-3">// pivot</div>
          <p>
            In early 2026 I let my admin team go and rebuilt every manual
            process around AI — Claude skills, n8n workflows, Supabase logs,
            custom dashboards. Not a cost cut. A bet that one person plus a
            working system beats five people plus a busy inbox.
          </p>
          <p className="mt-4">
            The bet paid off. The machine runs. So now I&apos;m doing two
            things: shipping <span className="text-foreground">LoanOS</span>{" "}
            for mortgage brokers, and building{" "}
            <span className="text-foreground">AI operating systems</span> for
            other small business owners who want the same kind of leverage.
          </p>
        </section>

        <Separator />

        <section>
          <div className="text-xs text-muted-foreground mb-3">// values</div>
          <ul className="space-y-3 list-none pl-0">
            <li>
              <span className="text-muted-foreground">— </span>
              Ship working systems, not slide decks.
            </li>
            <li>
              <span className="text-muted-foreground">— </span>
              Blue-collar ethic. Move fast, be direct, respect the work.
            </li>
            <li>
              <span className="text-muted-foreground">— </span>
              Faith first, family second, everything else after that.
            </li>
            <li>
              <span className="text-muted-foreground">— </span>
              Simple beats clever. Boring beats impressive.
            </li>
            <li>
              <span className="text-muted-foreground">— </span>
              If I can&apos;t explain it to my dad, I rebuild it.
            </li>
          </ul>
        </section>

        <Separator />

        <section>
          <div className="text-xs text-muted-foreground mb-3">
            // what I&apos;m building now
          </div>
          <p>
            <span className="text-foreground">LoanOS</span> — a CRM built for
            mortgage brokers who want to run their pipeline instead of drown
            in it. First external tenant onboarding this spring.
          </p>
          <p className="mt-4">
            <span className="text-foreground">Consulting</span> — AI operating
            systems for small businesses. Gyms, venues, service shops. I
            replace the admin work, not the owner.
          </p>
          <p className="mt-4">
            <span className="text-foreground">Writing</span> — essays at{" "}
            <a
              href="https://astyer.substack.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              astyer.substack.com
            </a>
            .
          </p>
        </section>

        <Separator />

        <section>
          <div className="text-xs text-muted-foreground mb-3">// home base</div>
          <p>Northwest Hills, Austin. Wife and two young daughters.</p>
        </section>
      </div>
    </div>
  );
}
