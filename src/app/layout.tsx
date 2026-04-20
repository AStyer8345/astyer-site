import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adam Styer — Systems Builder",
  description:
    "Mortgage broker by trade. Systems builder by obsession. I replaced my admin team with AI and help other operators do the same.",
  metadataBase: new URL("https://astyer-site.vercel.app"),
  openGraph: {
    title: "Adam Styer — Systems Builder",
    description:
      "I replaced my admin team with AI. Now I help other operators do the same.",
    url: "https://astyer-site.vercel.app",
    siteName: "Adam Styer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-mono bg-background text-foreground">
        <SiteNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
