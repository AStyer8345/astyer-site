import { ComingSoon } from "@/components/coming-soon";

export const metadata = {
  title: "Systems — Adam Styer",
  description:
    "A gallery of the live automations and AI systems running my business. n8n workflows, Claude skills, dashboards, and more.",
};

export default function SystemsPage() {
  return (
    <ComingSoon
      command="ls ./systems"
      kicker="live systems gallery"
      title="The workshop."
      teaser="A visual gallery of the automations running my business right now. Each card opens into a deep-dive on how the system is built — the n8n graph, the Claude skill, the data flow."
      phase2={[
        "Daily Briefing — 4-repo auto-generated HTML",
        "Contract Received — purchase contract → email + Salesforce",
        "Arive ↔ Supabase sync — loan and status streams",
        "Inbound email parser — Cloudflare → Postmark → Claude",
        "LoanOS Email Automation Dashboard",
        "Weekly Rate Update + Newsletter system",
        "15+ custom Claude skills (public repo)",
      ]}
    />
  );
}
