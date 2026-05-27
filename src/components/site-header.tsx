"use client";

import Link from "next/link";

import { useLanguage } from "@/components/language-provider";
import { chromeCopy, getLocalizedPortfolio } from "@/lib/i18n";

export function SiteHeader() {
  const { locale, toggleLocale } = useLanguage();
  const portfolio = getLocalizedPortfolio(locale);
  const copy = chromeCopy[locale];

  return (
    <header className="topbar">
      <nav className="nav">
        <Link href="/" className="brand">
          {portfolio.name}
        </Link>

        <div className="nav-center" aria-label="Primary navigation">
          {portfolio.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <button type="button" className="language-toggle" onClick={toggleLocale}>
            {locale === "en" ? copy.languageToggle.ko : copy.languageToggle.en}
          </button>

          <a href="mailto:gideokmin@gmail.com" className="nav-right">
            {copy.contactMe}
          </a>
        </div>
      </nav>
    </header>
  );
}
