import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getCaseStudy } from "@/lib/work";

const cs = getCaseStudy("adobe-creek-retreat")!;

export const metadata = {
  title: `${cs.name} — Case Study`,
  description: cs.blurb,
};

export default function AdobeCreekCaseStudy() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20 font-mono">
      <div className="text-xs text-muted-foreground mb-6">
        <span className="text-foreground">~/adam-styer</span>
        <span> $ </span>
        <span>cat ./work/{cs.slug}.md</span>
      </div>

      <div className="text-xs text-muted-foreground mb-3">// {cs.kicker}</div>
      <h1 className="text-4xl md:text-5xl leading-[1.1] tracking-tight mb-6">
        {cs.name}
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed mb-8">
        {cs.blurb}
      </p>

      <div className="flex flex-wrap gap-2 mb-12">
        {cs.stack.map((s) => (
          <span
            key={s}
            className="text-[10px] text-muted-foreground border border-border/60 rounded px-2 py-0.5"
          >
            {s}
          </span>
        ))}
      </div>

      <Separator className="mb-12" />

      <div className="space-y-12 text-base leading-relaxed">
        <section>
          <div className="text-xs text-muted-foreground mb-3">// problem</div>
          <h2 className="text-2xl mb-5">
            A 25-acre property doesn&apos;t market itself.
          </h2>
          <p className="text-muted-foreground">
            Adobe Creek Retreat is a family-run short-term rental in
            Fredericksburg, TX — 25 acres, three structures, sleeps 15. The
            land is the product: stargazing dark, hill country quiet,
            multi-generational layouts. My wife runs it. The bottleneck
            wasn&apos;t the property. It was every step around it — listing
            management, guest comms, content, search visibility. The kind of
            work that quietly fills a calendar.
          </p>
        </section>

        <section>
          <div className="text-xs text-muted-foreground mb-3">// approach</div>
          <h2 className="text-2xl mb-5">
            Same pattern as Rancho. Different inputs.
          </h2>
          <p className="text-muted-foreground mb-4">
            The Rancho Moonrise build worked. So instead of inventing a new
            architecture, I forked the pattern and adapted it for STR:
          </p>
          <ol className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">1. The site.</span>{" "}
              <span className="text-muted-foreground">
                Direct-booking-ready, mobile-first, optimized for hill country
                / Fredericksburg / large-group-rental long-tail searches.
              </span>
            </li>
            <li>
              <span className="text-foreground">2. The publishing engine.</span>{" "}
              <span className="text-muted-foreground">
                Weekly content — blog post, GBP update, Instagram. Polished
                voice for the site, casual voice for IG. My wife&apos;s face
                on the front; my pipeline behind it.
              </span>
            </li>
            <li>
              <span className="text-foreground">3. Guest ops.</span>{" "}
              <span className="text-muted-foreground">
                Templates and automations for booking confirmations,
                pre-arrival info, post-stay follow-ups. The kind of thing
                that&apos;s easy to half-build and then drop. Built once,
                maintained zero.
              </span>
            </li>
          </ol>
        </section>

        <section>
          <div className="text-xs text-muted-foreground mb-3">// stack</div>
          <h2 className="text-2xl mb-5">What&apos;s running.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">Next.js site</span>{" "}
              <span className="text-muted-foreground">— hosted on Vercel, lightweight, fast image delivery for the property gallery.</span>
            </li>
            <li>
              <span className="text-foreground">Same n8n content pipeline</span>{" "}
              <span className="text-muted-foreground">
                — forked from the Rancho instance with new prompts, new
                voice rules, new GBP credentials.
              </span>
            </li>
            <li>
              <span className="text-foreground">Claude skills</span>{" "}
              <span className="text-muted-foreground">
                — content drafting and SEO scans on a schedule, no human
                trigger needed.
              </span>
            </li>
            <li>
              <span className="text-foreground">Direct booking, not OTA-dependent</span>{" "}
              <span className="text-muted-foreground">
                — Airbnb / VRBO are channels, not the business. The site
                drives direct repeat-guest bookings.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="text-xs text-muted-foreground mb-3">// result</div>
          <h2 className="text-2xl mb-5">
            A second business that doesn&apos;t need a second operator.
          </h2>
          <p className="text-muted-foreground mb-4">
            My wife is the host face. The bookings, the comms, the warmth —
            all hers. What she doesn&apos;t do: sit and write blog posts,
            wrestle with website CMSes, chase down Google Business Profile
            edits, or audit the SEO rankings. The machine does that.
          </p>
          <p className="text-muted-foreground">
            The interesting lesson: the second deployment was 4× faster than
            the first because the pattern was already proven. Build one well,
            the second one is configuration.
          </p>
        </section>
      </div>

      <Separator className="my-16" />

      <div className="flex flex-wrap gap-3">
        <Link
          href="/contact"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Talk about a build like this
        </Link>
        <Link
          href="/work"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          ← All work
        </Link>
      </div>
    </article>
  );
}
