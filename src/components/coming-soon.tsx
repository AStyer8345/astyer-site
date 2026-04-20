import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

type Props = {
  title: string;
  command: string;
  kicker: string;
  teaser: string;
  phase2: string[];
};

export function ComingSoon({ title, command, kicker, teaser, phase2 }: Props) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 font-mono">
      <div className="text-xs text-muted-foreground mb-6">
        <span className="text-foreground">~/adam-styer</span>
        <span> $ </span>
        <span>{command}</span>
      </div>

      <div className="text-xs text-muted-foreground mb-3">// {kicker}</div>
      <h1 className="text-4xl md:text-5xl leading-[1.1] tracking-tight mb-8">
        {title}
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-12">
        {teaser}
      </p>

      <div className="border border-border/60 rounded-lg p-6 bg-card/40 mb-10">
        <div className="text-xs text-muted-foreground mb-4">
          // shipping in Phase 2
        </div>
        <ul className="space-y-2 text-sm">
          {phase2.map((item) => (
            <li key={item}>
              <span className="text-muted-foreground">— </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex gap-3">
        <Link
          href="/contact"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Get in touch
        </Link>
        <Link
          href="/"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          ← Home
        </Link>
      </div>
    </div>
  );
}
