import type { Metadata } from "next";
import type { ReactNode } from "react";

import { LanguageProvider } from "@/components/language-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteUrl } from "@/lib/site";
import "@/app/globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Sean Min | Portfolio",
  description:
    "Portfolio for Sean Min, an entry-level Data Analyst, Data Engineer, and Financial Analyst candidate building decision-ready systems.",
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LanguageProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
