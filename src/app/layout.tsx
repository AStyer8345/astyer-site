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
  title: "Adam Styer — AI operating systems for small business operators",
  description:
    "Adam Styer builds AI operating systems for small business operators. Mortgage broker, LoanOS founder, and operator-consultant — applied across mortgage, venues, STR, and client ops.",
  metadataBase: new URL("https://astyer-site.vercel.app"),
  openGraph: {
    title: "Adam Styer — AI operating systems for small business operators",
    description:
      "Operator who builds AI operating systems. Mortgage broker, LoanOS founder, applied across venues, STR, and client ops.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <SiteNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
