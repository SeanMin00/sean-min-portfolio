"use client";

import { useState } from "react";

import { useLanguage } from "@/components/language-provider";
import { chromeCopy, getLocalizedPortfolio } from "@/lib/i18n";
import type { RoleKey } from "@/types/portfolio";

const roleIcons: Record<RoleKey, string> = {
  all: "◧",
  data: "◫",
  finance: "⌁",
  product: "✦"
};

export function EntryPage() {
  const { locale } = useLanguage();
  const portfolio = getLocalizedPortfolio(locale);
  const copy = chromeCopy[locale];
  const [selectedRole, setSelectedRole] = useState<RoleKey>("all");
  const selectedLens = portfolio.roleLenses[selectedRole];

  return (
    <main className="entry-page-shell">
      <form className="entry-page" action="/portfolio" method="get">
        <div className="entry-ambient entry-ambient-left" aria-hidden="true" />
        <div className="entry-ambient entry-ambient-right" aria-hidden="true" />
        <div className="entry-scanline" aria-hidden="true" />

        <div className="entry-page-copy">
          <p className="entry-eyebrow">{copy.entryEyebrow}</p>
          <h1>{copy.entryHeading}</h1>
          <p className="entry-subtitle">{copy.entrySubtitle}</p>
        </div>

        <div className="entry-grid" role="list" aria-label={copy.entryHeading}>
          {portfolio.roleOptions.map((role) => {
            const isActive = selectedRole === role.key;
            const lens = portfolio.roleLenses[role.key];

            return (
              <label
                key={role.key}
                htmlFor={`entry-role-${role.key}`}
                className={`entry-card${isActive ? " active" : ""}`}
                aria-pressed={isActive}
              >
                <input
                  id={`entry-role-${role.key}`}
                  type="radio"
                  name="view"
                  value={role.key}
                  checked={isActive}
                  onChange={() => setSelectedRole(role.key)}
                  className="entry-card-input"
                />
                <span className="entry-card-glow" aria-hidden="true" />
                <span className="entry-card-icon" aria-hidden="true">
                  {roleIcons[role.key]}
                </span>
                {isActive ? <span className="entry-card-badge">{copy.entrySelected}</span> : null}
                <strong>{role.label}</strong>
                <p>{lens.entryDescription}</p>
              </label>
            );
          })}
        </div>

        <div className="entry-page-cta">
          <div className="entry-current-lens">
            <span>{copy.filterCurrent}</span>
            <strong>{portfolio.roleOptions.find((role) => role.key === selectedRole)?.label}</strong>
          </div>

          <button type="submit" className="entry-cta-button">
            {copy.entryCta}
          </button>

          <p className="entry-hint">{copy.entryHint}</p>
        </div>

        <div className="entry-preview-note">
          <span>{selectedLens.title}</span>
        </div>
      </form>
    </main>
  );
}
