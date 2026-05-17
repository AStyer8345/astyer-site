import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Writing — Adam Styer",
  description:
    "Essays and field notes from Adam Styer on AI operating systems, mortgage operations, small business automation, faith, failure, and scale.",
  alternates: {
    canonical: "/writing",
  },
  openGraph: {
    title: "Writing — Adam Styer",
    description:
      "Field notes on AI operating systems, mortgage operations, small business automation, faith, failure, and scale.",
    url: "/writing",
    type: "website",
  },
};

export default function WritingPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <div className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
        Writing
      </div>

      <h1 className="text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight mb-6 text-balance">
        Field notes from the workshop.
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-6">
        Essays on AI operating systems, mortgage operations, small business
        automation, faith, failure, and scale. This page is the public index for
        the ideas behind the work: what I&apos;m testing, what broke, what
        shipped, and what I&apos;d build again.
      </p>

      <div className="border border-border rounded-lg p-6 bg-card mb-12">
        <h2 className="text-lg font-medium mb-2">Start with the work.</h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
          Until the essay feed is repointed, the best writing on the site is in
          the system and case-study breakdowns.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/systems"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Read the systems
          </Link>
          <Link
            href="/work"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            See case studies
          </Link>
        </div>
      </div>

      <div className="grid gap-4">
        <Link
          href="/systems/weekly-rate-update"
          className="block border border-border rounded-lg bg-card p-6 hover:border-foreground/30 transition"
        >
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-2">
            System note
          </div>
          <h2 className="text-xl font-medium mb-3">
            Weekly Rate Update: one paste, three outputs.
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            How a mortgage rate sheet turns into a text, an email, and a public
            landing page without turning Friday into content chores.
          </p>
        </Link>

        <Link
          href="/work/rancho-moonrise"
          className="block border border-border rounded-lg bg-card p-6 hover:border-foreground/30 transition"
        >
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-2">
            Case study
          </div>
          <h2 className="text-xl font-medium mb-3">
            Rancho Moonrise: build the machine, then feed the machine.
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The operating system behind a wedding venue: search, publishing,
            lead flow, and the owner-readable digest.
          </p>
        </Link>
      </div>

      <div className="border-t border-border mt-14 pt-8 text-sm text-muted-foreground leading-relaxed">
        Want a heads-up when the dedicated essay feed lands?{" "}
        <a
          href="mailto:adam@styermortgage.com?subject=writing"
          className="underline underline-offset-4 decoration-accent hover:text-foreground"
        >
          Send a note
        </a>
        .
      </div>
    </div>
  );
}
