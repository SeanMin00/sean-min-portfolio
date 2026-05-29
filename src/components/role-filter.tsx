"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useState } from "react";

import { useLanguage } from "@/components/language-provider";
import { chromeCopy } from "@/lib/i18n";
import type { Project, RoleKey } from "@/types/portfolio";

type RoleOption = {
  key: RoleKey;
  label: string;
};

type RoleFilterProps = {
  projects: Project[];
  roleOptions: RoleOption[];
};

function matchesRole(project: Project, activeRole: RoleKey) {
  return activeRole === "all" || project.roles.includes(activeRole);
}

function isFeaturedForRole(project: Project, activeRole: RoleKey) {
  if (activeRole === "all") {
    return project.featured;
  }

  return project.featuredRoles?.includes(activeRole) ?? false;
}

function getVisualProps(project: Project) {
  if (project.liveEmbedUrl) {
    return {
      className: "project-visual live-embed",
      style: {
        "--project-embed-scale": String(project.liveEmbedScale ?? 0.47)
      } as CSSProperties
    };
  }

  if (project.visualStyle === "presentation") {
    return {
      className: "project-visual presentation-preview",
      style: undefined
    };
  }

  if (project.visualStyle === "financial-deck") {
    return {
      className: "project-visual financial-preview",
      style: {
        "--financial-preview-image": `url("${project.visualSrc}")`
      } as CSSProperties
    };
  }

  if (!project.visualSrc) {
    return {
      className: "project-visual",
      style: undefined
    };
  }

  return {
    className: "project-visual has-image",
    style: {
      "--project-visual-image": `url("${project.visualSrc}")`
    } as CSSProperties
  };
}

export function RoleFilter({ projects, roleOptions }: RoleFilterProps) {
  const [activeRole, setActiveRole] = useState<RoleKey>("all");
  const { locale } = useLanguage();
  const copy = chromeCopy[locale];

  const visibleProjects = projects.filter((project) => matchesRole(project, activeRole));
  const activeFeaturedProject =
    visibleProjects.find((project) => isFeaturedForRole(project, activeRole)) ??
    visibleProjects.find((project) => project.featured) ??
    visibleProjects[0] ??
    null;
  const gridProjects = visibleProjects.filter((project) => project.slug !== activeFeaturedProject?.slug);
  const activeRoleLabel =
    roleOptions.find((role) => role.key === activeRole)?.label ?? roleOptions[0]?.label ?? "";

  return (
    <>
      <div className="recruiter-strip">
        <div className="filter-inner">
          <div className="filter-panel">
            <div className="filter-copy">
              <div className="recruiter-badge">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M1.5 12s3.8-7 10.5-7 10.5 7 10.5 7-3.8 7-10.5 7S1.5 12 1.5 12Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
                <span>{copy.viewingAsRecruiter}</span>
              </div>

              <h3 className="filter-heading">{copy.filterHeading}</h3>
              <p className="filter-helper">{copy.filterHelper}</p>
            </div>

            <div className="filter-controls">
              <div className="role-tabs" role="tablist" aria-label="Recruiter role filters">
                {roleOptions.map((role) => {
                  const isActive = activeRole === role.key;

                  return (
                    <button
                      key={role.key}
                      type="button"
                      className={`role-tab${isActive ? " active" : ""}`}
                      onClick={() => setActiveRole(role.key)}
                      aria-pressed={isActive}
                    >
                      <span className="role-tab-dot" aria-hidden="true" />
                      <span>{role.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="filter-divider" aria-hidden="true" />

              <div className="filter-state">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M12 2v3.5M12 18.5V22M2 12h3.5M18.5 12H22M5.2 5.2l2.5 2.5M16.3 16.3l2.5 2.5M5.2 18.8l2.5-2.5M16.3 7.7l2.5-2.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="filter-state-label">{copy.filterCurrent}</span>
                <strong>{activeRoleLabel}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="projects" className="projects-page section-anchor">
        <div className="container">
          {activeFeaturedProject ? (
            <article className="project-feature">
              <div
                className={getVisualProps(activeFeaturedProject).className}
                style={getVisualProps(activeFeaturedProject).style}
                data-label={activeFeaturedProject.label}
                aria-label={activeFeaturedProject.visualAlt ?? activeFeaturedProject.title}
              >
                {activeFeaturedProject.liveEmbedUrl ? (
                  <>
                    <div className="project-embed-shell">
                      <iframe
                        src={activeFeaturedProject.liveEmbedUrl}
                        title={`${activeFeaturedProject.title} live preview`}
                        className="project-embed-frame"
                        loading="lazy"
                      />
                    </div>
                    <a
                      href={activeFeaturedProject.liveEmbedUrl}
                      className="project-visual-link"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${activeFeaturedProject.title} website`}
                    >
                      <span aria-hidden="true">↗</span>
                    </a>
                  </>
                ) : activeFeaturedProject.visualStyle === "presentation" ? (
                  <a
                    href={activeFeaturedProject.links[0]?.href ?? "#"}
                    className="presentation-preview-shell"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${activeFeaturedProject.title} presentation`}
                  >
                    <div className="presentation-deck">
                      <span className="presentation-circle presentation-circle-left" aria-hidden="true" />
                      <span className="presentation-circle presentation-circle-right" aria-hidden="true" />

                      <div className="presentation-deck-main">
                        <div className="presentation-brand">
                          <span className="presentation-brand-mark" aria-hidden="true">
                            <span />
                            <span />
                          </span>
                          <span className="presentation-brand-text">Fashion Nova Inc.</span>
                        </div>

                        <strong>
                          <span className="presentation-title-dark">Fashion Nova</span>
                          <span className="presentation-title-accent">Data Analysis</span>
                        </strong>

                        <div className="presentation-meta">
                          <span className="presentation-meta-pill presentation-meta-name">
                            Gideok Min
                          </span>
                          <span className="presentation-meta-pill presentation-meta-date">
                            <strong>Date:</strong> December 2025
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                ) : activeFeaturedProject.visualStyle === "financial-deck" ? (
                  <div className="financial-preview-shell" aria-hidden="true">
                    <div className="financial-preview-rail">
                      <div className="financial-preview-card financial-preview-card-primary" />
                      <div className="financial-preview-card financial-preview-card-secondary" />
                      <div className="financial-preview-card financial-preview-card-tertiary" />
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="project-content">
                <p className="project-kicker">{activeFeaturedProject.kicker}</p>
                <h2>
                  {activeFeaturedProject.slug === "clink-product-strategy"
                    ? "Clink!"
                    : activeFeaturedProject.title}
                </h2>
                <div className="project-date">{activeFeaturedProject.date}</div>

                <div className="project-summary">{activeFeaturedProject.summary}</div>
                <div className="project-desc">{activeFeaturedProject.description}</div>

                <ul className="bullets">
                  {activeFeaturedProject.solution.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="chip-row">
                  {activeFeaturedProject.stack.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <Link href={`/projects/${activeFeaturedProject.slug}`} className="btn primary">
                    {copy.viewProject}
                  </Link>

                  {activeFeaturedProject.links.slice(0, 1).map((link) => (
                    <a
                      key={`${activeFeaturedProject.slug}-${link.href}`}
                      href={link.href}
                      className="btn"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ) : (
            <div className="empty-state">
              {copy.noProjects}
            </div>
          )}

          <div className="project-grid">
            {gridProjects.map((project) => (
              <article key={project.slug} className="project-card">
                <div>
                  <div className="card-kicker">{project.kicker}</div>
                  <h3>{project.shortTitle}</h3>
                  <p>{project.summary}</p>

                  <div className="metric-pair">
                    {project.metrics.map((metric) => (
                      <div key={`${project.slug}-${metric.label}`} className="metric">
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="chip-row">
                    {project.stack.slice(0, 4).map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <Link href={`/projects/${project.slug}`} className="btn">
                  {copy.viewProject}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
