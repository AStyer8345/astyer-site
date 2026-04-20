import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata = {
  title: "Contact — Adam Styer",
  description:
    "Book a 15-minute call or send a note. Talk about AI operating systems, LoanOS, or a project you have in mind.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 font-mono">
      <div className="text-xs text-muted-foreground mb-6">
        <span className="text-foreground">~/adam-styer</span>
        <span> $ </span>
        <span>contact --open</span>
      </div>

      <h1 className="text-4xl md:text-5xl leading-[1.1] tracking-tight mb-6">
        Let&apos;s talk.
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-10">
        If you&apos;re an operator wondering where AI actually fits in your
        business, or a broker curious about LoanOS, grab 15 minutes or send a
        note.
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="border border-border/60 rounded-lg p-6 bg-card/40">
          <div className="text-xs text-muted-foreground mb-3">
            // 15-minute call
          </div>
          <h2 className="text-lg mb-2">Book on Calendly</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            Fastest path. Pick a time that works. No pitch — just a
            conversation about what you&apos;re trying to solve.
          </p>
          <a
            href="https://calendly.com/adamstyer/15minutes"
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Open Calendly →
          </a>
        </div>

        <div className="border border-border/60 rounded-lg p-6 bg-card/40">
          <div className="text-xs text-muted-foreground mb-3">
            // async
          </div>
          <h2 className="text-lg mb-2">Send an email</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            Prefer to write first? Tell me what you&apos;re working on. I read
            everything, reply to most.
          </p>
          <a
            href="mailto:adam@styermortgage.com"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            adam@styermortgage.com →
          </a>
        </div>
      </div>

      <Separator className="my-16" />

      <div className="text-xs text-muted-foreground mb-3">// for brokers</div>
      <p className="text-base leading-relaxed max-w-2xl">
        Looking for a mortgage?{" "}
        <a
          href="https://mslp.my1003app.com/513013/register"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          Start an application →
        </a>
      </p>
    </div>
  );
}
