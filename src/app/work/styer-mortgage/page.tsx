import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getCaseStudy } from "@/lib/work";

const cs = getCaseStudy("styer-mortgage")!;

export const metadata = {
  title: `${cs.name} — Case Study`,
  description: cs.blurb,
};

export default function StyerMortgageCaseStudy() {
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
            A WordPress site I&apos;d outgrown.
          </h2>
          <p className="text-muted-foreground">
            styermortgage.com was running on a stack I&apos;d inherited and
            couldn&apos;t fully control: WordPress, a half-dozen plugins, a
            theme that broke whenever it updated. Page loads were slow.
            Editing copy meant logging into an admin panel I dreaded. Every
            change was a small fight with a tool I didn&apos;t want to learn.
          </p>
        </section>

        <section>
          <div className="text-xs text-muted-foreground mb-3">// approach</div>
          <h2 className="text-2xl mb-5">
            Strip it back to HTML, CSS, and JS.
          </h2>
          <p className="text-muted-foreground mb-4">
            For a brokerage marketing site, I didn&apos;t need a CMS. I needed
            pages that loaded fast, ranked well, and let me edit copy in a
            text editor. The whole thing became a static site I could read in
            an afternoon.
          </p>
          <p className="text-muted-foreground">
            I built it inside Claude Code. Claude wrote first drafts of the
            HTML and CSS; I edited it like a human edits a draft. The result
            was a hand-rolled site without the time cost of actually
            hand-rolling every line.
          </p>
        </section>

        <section>
          <div className="text-xs text-muted-foreground mb-3">// stack</div>
          <h2 className="text-2xl mb-5">Boring on purpose.</h2>
          <ul className="space-y-3 pl-0 list-none">
            <li>
              <span className="text-foreground">Plain HTML / CSS / JS</span>{" "}
              <span className="text-muted-foreground">
                — no framework, no build step, no node_modules. View source
                and you can read it.
              </span>
            </li>
            <li>
              <span className="text-foreground">Netlify hosting</span>{" "}
              <span className="text-muted-foreground">
                — push to main, deploy. Free tier, more than fast enough.
              </span>
            </li>
            <li>
              <span className="text-foreground">Claude Code as the editor</span>{" "}
              <span className="text-muted-foreground">
                — every copy change, every new section, every CSS tweak goes
                through a Claude conversation. Version controlled in git.
              </span>
            </li>
            <li>
              <span className="text-foreground">No analytics bloat, no plugins</span>{" "}
              <span className="text-muted-foreground">
                — Plausible for the basics. Nothing else allowed unless it
                earns its kilobyte.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <div className="text-xs text-muted-foreground mb-3">// result</div>
          <h2 className="text-2xl mb-5">
            Faster, cheaper, easier to change.
          </h2>
          <p className="text-muted-foreground mb-4">
            Page loads dropped to sub-second. Hosting cost dropped to zero.
            The maintenance loop dropped from &quot;dread it&quot; to
            &quot;type the change in Claude.&quot; Three things compounded.
          </p>
          <p className="text-muted-foreground">
            More important: the act of stripping out WordPress was the proof
            point that broke the rest of my admin stack open. If a brokerage
            website didn&apos;t need a CMS, what else didn&apos;t need the
            tool I was paying for? That question kicked off the entire
            replace-the-admin-team rebuild.
          </p>
        </section>
      </div>

      <Separator className="my-16" />

      <div className="flex flex-wrap gap-3">
        <a
          href="https://styermortgage.com"
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Visit styermortgage.com →
        </a>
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
