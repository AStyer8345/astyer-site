import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adam Styer — AI operating systems for small business operators",
  description:
    "Adam Styer builds AI operating systems for small business operators. Mortgage broker, LoanOS founder, and operator-consultant — applied across mortgage, venues, STR, and client ops.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Adam Styer — AI operating systems for small business operators",
    description:
      "Operator who builds AI operating systems. Mortgage broker, LoanOS founder, applied across venues, STR, and client ops.",
    url: siteUrl,
    siteName: "Adam Styer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adam Styer — AI operating systems for small business operators",
    description:
      "Operator who builds AI operating systems across mortgage, venues, STR, and client ops.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Adam Styer",
    url: siteUrl,
    jobTitle: "AI operating systems builder and mortgage broker",
    description:
      "Adam Styer builds AI operating systems for small business operators and mortgage brokers.",
    email: "mailto:adam@styermortgage.com",
    sameAs: ["https://github.com/AStyer8345", "https://styermortgage.com"],
    worksFor: {
      "@type": "Organization",
      name: "Mortgage Solutions LP",
      url: "https://styermortgage.com",
    },
    knowsAbout: [
      "AI operating systems",
      "mortgage brokerage operations",
      "LoanOS",
      "n8n workflows",
      "Claude skills",
      "Supabase",
      "small business automation",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SiteNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
