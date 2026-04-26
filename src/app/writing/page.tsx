export const metadata = {
  title: "Writing — Adam Styer",
  description:
    "Essays on faith, systems, failure, scale. Substack feed coming back soon.",
};

export default function WritingPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <div className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
        Writing
      </div>

      <h1 className="text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight mb-6 text-balance">
        Thinking out loud.
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-10">
        Faith, systems, failure, scale. Short sentences, no fluff. The Substack
        feed is being repointed — links and the live feed will return here once
        the canonical URL is settled.
      </p>

      <div className="border border-border rounded-lg p-6 bg-card text-sm text-muted-foreground leading-relaxed">
        Want a heads-up when essays start landing here?{" "}
        <a
          href="mailto:adam@styermortgage.com?subject=writing"
          className="underline underline-offset-4 decoration-accent hover:text-foreground"
        >
          Send a note
        </a>{" "}
        and I&apos;ll add you to the list.
      </div>
    </div>
  );
}
