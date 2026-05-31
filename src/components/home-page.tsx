"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { useLanguage } from "@/components/language-provider";
import { RoleLensFilter, RoleProjectShowcase } from "@/components/role-filter";
import { chromeCopy, getLocalizedPortfolio, getLocalizedProjects } from "@/lib/i18n";
import type { RoleKey } from "@/types/portfolio";

type HomePageProps = {
  initialRole?: RoleKey;
};

export function HomePage({ initialRole = "all" }: HomePageProps) {
  const { locale } = useLanguage();
  const portfolio = getLocalizedPortfolio(locale);
  const projects = getLocalizedProjects(locale);
  const copy = chromeCopy[locale];
  const router = useRouter();
  const [activeRole, setActiveRole] = useState<RoleKey>(initialRole);
  const activeLens = portfolio.roleLenses[activeRole];
  const introParagraphs = activeLens.introParagraphs ?? portfolio.introCopy;
  const summaryCards = activeLens.skillCards ?? portfolio.summaryCards;

  const handleRoleChange = (role: RoleKey) => {
    setActiveRole(role);
    router.replace(`/portfolio?view=${role}`, { scroll: false });
  };

  return (
    <>
      <main>
        <section id="about" className="hero section-anchor">
          <div className="container hero-grid">
            <div className="portrait-shell">
              <div className="portrait portrait-photo" role="img" aria-label={portfolio.profileImageAlt} />
              <p className="portrait-note">{copy.portraitNote}</p>
            </div>

            <div>
              <p className="hero-kicker">{activeLens.title}</p>
              <h1>{portfolio.name}</h1>

              <RoleLensFilter
                roleOptions={portfolio.roleOptions}
                roleLenses={portfolio.roleLenses}
                activeRole={activeRole}
                setActiveRole={handleRoleChange}
              />

              <div className="subtitle">{activeLens.intro}</div>
              <div className="intro-lead">
                {activeLens.whyFit ?? portfolio.introLead}
              </div>

              <div className="intro-copy">
                {introParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="links" aria-label="Contact and profile links">
                {portfolio.externalLinks.map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="link-pill"
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span key={item.label} className="link-pill muted-pill">
                      {item.label}
                    </span>
                  )
                )}
              </div>

              <div className="summary-cards">
                {summaryCards.map((card) => (
                  <article key={card.title} className="summary-card">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    <div className="chip-row chip-list">
                      {card.chips.map((chip) => (
                        <span key={chip} className="chip chip-plain">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <section className="section">
                <h2 className="section-title">{copy.education}</h2>
                <div className="rule" />
                {portfolio.education.map((item) => (
                  <div key={item.title} className="timeline-row">
                    <div className="timeline-date">{item.date}</div>
                    <div className="timeline-main">
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </div>
                  </div>
                ))}
              </section>

              <section className="section">
                <h2 className="section-title">{copy.certifications}</h2>
                <div className="rule" />
                {portfolio.certifications.map((item) => (
                  <div key={item.title} className="timeline-row">
                    <div className="timeline-date">{item.date}</div>
                    <div className="timeline-main">
                      {item.href ? (
                        <strong>
                          <a href={item.href} target="_blank" rel="noreferrer">
                            {item.title}
                          </a>
                        </strong>
                      ) : (
                        <strong>{item.title}</strong>
                      )}
                      <span>{item.subtitle}</span>
                    </div>
                  </div>
                ))}
              </section>
            </div>
          </div>
        </section>

        <RoleProjectShowcase
          projects={projects}
          roleOptions={portfolio.roleOptions}
          roleLenses={portfolio.roleLenses}
          activeRole={activeRole}
          setActiveRole={handleRoleChange}
        />

        <section id="skills" className="skills-section section-anchor">
          <div className="container">
            <h2 className="section-title">{copy.skills}</h2>
            <div className="rule" />

            <div className="skills-grid">
              {portfolio.skillGroups.map((group) => (
                <div key={group.title} className="skill-card">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact section-anchor">
          <div className="contact-inner">
            <div>
              <h2>{portfolio.contact.title}</h2>
              <p>{portfolio.contact.description}</p>
            </div>

            <Link href={portfolio.contact.ctaHref} className="contact-cta">
              {portfolio.contact.ctaLabel}
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
