import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getCaseStudy } from "@/lib/work";

const cs = getCaseStudy("rancho-moonrise")!;

export const metadata = {
  title: `${cs.name} — Case Study`,
  description: cs.blurb,
};

export default function RanchoMoonriseCaseStudy() {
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
          <h2 className="text-2xl mb-5">A venue with no machine behind it.</h2>
          <p className="text-muted-foreground">
            Rancho Moonrise is a wedding and event venue in Manor, TX — a
            working ranch that opens its gates to couples, family reunions,
            and corporate retreats. The owners had the space. They had the
            story. What they didn&apos;t have was a system: no website that
            ranked, no way to publish content consistently, no clear path from
            &quot;someone Googled us&quot; to &quot;booked and paid.&quot;
          </p>
        </section>

        <section>
          <div className="text-xs text-muted-foreground mb-3">// approach</div>
          <h2 className="text-2xl mb-5">
            Build the machine, then feed the machine.
          </h2>
          <p className="text-muted-foreground mb-4">
            The brief wasn&apos;t &quot;make a pretty site.&quot; It was
            &quot;own the local search term and make the inbox fill itself.&quot;
            So I broke the work into three loops:
          </p>
          <ol className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">1. The site.</span>{" "}
              <span className="text-muted-foreground">
                Custom build, fast, mobile-first, optimized for the &quot;wedding
                venue near Austin / Manor / east Travis County&quot; long tail.
              </span>
            </li>
            <li>
              <span className="text-foreground">2. The publishing engine.</span>{" "}
              <span className="text-muted-foreground">
                Weekly blog + Google Business Profile updates + Instagram posts,
                all generated from a single intake and auto-scheduled. Polished
                voice for the site, casual voice for Instagram.
              </span>
            </li>
            <li>
              <span className="text-foreground">3. The intelligence layer.</span>{" "}
              <span className="text-muted-foreground">
                Daily SEO checks, weekly competitive scans, and monthly
                performance digests — so the humans running the venue know what
                to tune without reading a dashboard.
              </span>
            </li>
          </ol>
        </section>

        <section>
          <div className="text-xs text-muted-foreground mb-3">// stack</div>
          <h2 className="text-2xl mb-5">What&apos;s running under the hood.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">Next.js site</span>{" "}
              <span className="text-muted-foreground">— hosted on Vercel, static where possible, fast on 4G.</span>
            </li>
            <li>
              <span className="text-foreground">n8n workflow</span>{" "}
              <span className="text-muted-foreground">
                — one master content pipeline that fans out to blog, GBP, and
                Instagram. Different voice per channel.
              </span>
            </li>
            <li>
              <span className="text-foreground">Claude skills</span>{" "}
              <span className="text-muted-foreground">
                — content generation, competitive intel, SEO gap analysis. All
                triggered on schedule.
              </span>
            </li>
            <li>
              <span className="text-foreground">Two-tier publishing</span>{" "}
              <span className="text-muted-foreground">
                — blog + GBP auto-publish, Instagram waits for a one-click
                approval from the owner.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="text-xs text-muted-foreground mb-3">// result</div>
          <h2 className="text-2xl mb-5">
            Organic leads stopped being a coin flip.
          </h2>
          <p className="text-muted-foreground mb-4">
            The venue now owns its niche search terms in the east Austin
            market. Content ships every week without anyone staring at a blank
            page. The owners spend their time touring couples and running
            events — not fighting WordPress or guessing what to post.
          </p>
          <p className="text-muted-foreground">
            The site is quiet proof of the pattern I sell to every consulting
            client: build the operating system once, feed it a small ongoing
            habit, and it pays compounding dividends.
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
