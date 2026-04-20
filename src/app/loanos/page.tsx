import { ComingSoon } from "@/components/coming-soon";

export const metadata = {
  title: "LoanOS — Adam Styer",
  description:
    "LoanOS: a CRM built for mortgage brokers who want to run their pipeline instead of drown in it.",
};

export default function LoanOSPage() {
  return (
    <ComingSoon
      command="cat ./loanos/README"
      kicker="the product"
      title="LoanOS."
      teaser="A CRM built for mortgage brokers who want to run their pipeline — not drown in it. Contacts, pipeline, drip campaigns. Everything else earns its spot or gets cut."
      phase2={[
        "Product overview page with screenshots",
        "Three-pillar breakdown: Contacts · Pipeline · Drip",
        "Pricing (early access)",
        "Waitlist for external tenants",
      ]}
    />
  );
}
