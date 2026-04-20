import { ComingSoon } from "@/components/coming-soon";

export const metadata = {
  title: "Writing — Adam Styer",
  description:
    "Essays on faith, systems, failure, and scale. Published on Substack at astyer.substack.com.",
};

export default function WritingPage() {
  return (
    <ComingSoon
      command="tail -f ./writing"
      kicker="essays"
      title="Thinking out loud."
      teaser="Essays on Substack — faith, systems, failure, scale. Written the way I talk. Short sentences, no fluff."
      phase2={[
        "Live Substack RSS feed",
        "Most-read posts pinned to top",
        "Subscribe form inline",
        "Archive by theme: systems / faith / business",
      ]}
    />
  );
}
