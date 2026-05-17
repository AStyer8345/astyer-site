export const siteUrl = "https://astyer-site.vercel.app";

export const siteRoutes = [
  "",
  "/about",
  "/contact",
  "/loanos",
  "/systems",
  "/systems/arive-supabase-sync",
  "/systems/claude-skills-catalog",
  "/systems/contract-received",
  "/systems/daily-briefing",
  "/systems/inbound-email-parser",
  "/systems/loanos-email-automation",
  "/systems/weekly-rate-update",
  "/work",
  "/work/adobe-creek-retreat",
  "/work/rancho-moonrise",
  "/work/styer-mortgage",
  "/writing",
] as const;

export function absoluteUrl(path = "") {
  return new URL(path, siteUrl).toString();
}
