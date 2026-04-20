import { ComingSoon } from "@/components/coming-soon";

export const metadata = {
  title: "Work — Adam Styer",
  description:
    "Case studies: consulting and AI operating systems I've built for small businesses.",
};

export default function WorkPage() {
  return (
    <ComingSoon
      command="ls ./work"
      kicker="case studies"
      title="Selected work."
      teaser="Small businesses I've built AI operating systems for. Each case study walks through the problem, the approach, the stack, and the result."
      phase2={[
        "Rancho Moonrise — venue ops + SEO engine",
        "OTL Fitness — gym owner AI operating system",
        "Adobe Creek Retreat — STR booking operations",
        "Styer Mortgage — custom site, no WordPress",
      ]}
    />
  );
}
