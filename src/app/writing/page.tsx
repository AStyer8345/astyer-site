import { SubstackFeed } from "@/components/substack-feed";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Writing — Adam Styer",
  description:
    "Essays on faith, systems, failure, scale. Published at astyer.substack.com, mirrored here.",
};

export default function WritingPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 font-mono">
      <div className="text-xs text-muted-foreground mb-6">
        <span className="text-foreground">~/adam-styer</span>
        <span> $ </span>
        <span>tail -f ./writing</span>
      </div>

      <div className="text-xs text-muted-foreground mb-3">// essays</div>
      <h1 className="text-4xl md:text-5xl leading-[1.1] tracking-tight mb-6">
        Thinking out loud.
      </h1>
      <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-10">
        Faith, systems, failure, scale. Written the way I talk — short
        sentences, no fluff. Hosted on Substack, mirrored here.
      </p>

      <div className="flex flex-wrap gap-3 mb-14">
        <a
          href="https://astyer.substack.com/subscribe"
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Subscribe on Substack →
        </a>
        <a
          href="https://astyer.substack.com"
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Visit astyer.substack.com
        </a>
      </div>

      <div className="text-xs text-muted-foreground mb-4">// recent posts</div>
      <SubstackFeed />
    </div>
  );
}
