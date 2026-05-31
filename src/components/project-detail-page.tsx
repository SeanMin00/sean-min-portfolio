"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { useLanguage } from "@/components/language-provider";
import { chromeCopy, getLocalizedProject } from "@/lib/i18n";
import type { Project } from "@/types/portfolio";

type ProjectDetailPageProps = {
  project: Project;
};

function getPdfPreviewSrc(src: string) {
  return `${src}#toolbar=0&navpanes=0&scrollbar=1&view=FitH&page=1`;
}

function renderDetailVisual(visual: NonNullable<Project["detailVisual"]>, extraClassName = "") {
  if (visual.kind === "pdf") {
    const pdfSrc = `${visual.src}#toolbar=0&navpanes=0&scrollbar=0&view=FitH&page=1`;

    return (
      <figure className={`detail-figure detail-pdf-figure ${extraClassName}`.trim()}>
        <div className="detail-pdf-shell">
          <iframe
            src={pdfSrc}
            title={visual.alt}
            className="detail-pdf-frame"
            loading="lazy"
          />
        </div>
        {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
      </figure>
    );
  }

  return (
    <figure className={`detail-figure ${extraClassName}`.trim()}>
      <Image
        src={visual.src}
        alt={visual.alt}
        className="detail-figure-image"
        width={1600}
        height={1000}
      />
      {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
    </figure>
  );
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

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const { locale } = useLanguage();
  const copy = chromeCopy[locale];
  const localizedProject = getLocalizedProject(project, locale);
  const shouldShowDetailVisual = localizedProject.showDetailVisual ?? true;
  const hasCaseStudies = Boolean(localizedProject.caseStudies?.length);
  const panelVisualMode = localizedProject.caseStudyVisualMode === "panel";
  const hiddenPanelSteps = localizedProject.panelVisualHiddenSteps ?? [];
  const isPanelVisualHidden = (step: number) => hiddenPanelSteps.includes(step);

  return (
    <main className={`detail-page-shell${hasCaseStudies ? " snap-case-study" : ""}`}>
      <section className="detail-page">
        <div className="container">
          <Link href="/portfolio#projects" className="back-link">
            {copy.backToProjects}
          </Link>

          <div
            className={`detail-hero${shouldShowDetailVisual ? "" : " no-visual"}${
              hasCaseStudies ? " snap-panel" : ""
            }`}
          >
            {shouldShowDetailVisual ? (
              <div
                className={getVisualProps(localizedProject).className}
                style={getVisualProps(localizedProject).style}
                data-label={localizedProject.label}
                aria-label={localizedProject.visualAlt ?? localizedProject.title}
              >
                {localizedProject.liveEmbedUrl ? (
                  <div className="project-embed-shell">
                    <iframe
                      src={localizedProject.liveEmbedUrl}
                      title={`${localizedProject.title} live preview`}
                      className="project-embed-frame"
                      loading="lazy"
                    />
                  </div>
                ) : localizedProject.visualStyle === "presentation" ? (
                  <a
                    href={localizedProject.links[0]?.href ?? "#"}
                    className="presentation-preview-shell"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${localizedProject.title} presentation`}
                  >
                    <div className="presentation-deck">
                      <span
                        className="presentation-circle presentation-circle-left"
                        aria-hidden="true"
                      />
                      <span
                        className="presentation-circle presentation-circle-right"
                        aria-hidden="true"
                      />

                      <div className="presentation-deck-main">
                        <div className="presentation-brand">
                          <span className="presentation-brand-mark" aria-hidden="true">
                            <span />
                            <span />
                          </span>
                          <span className="presentation-brand-text">
                            {locale === "ko" ? "Fashion Nova Inc." : "Fashion Nova Inc."}
                          </span>
                        </div>

                        <strong>
                          <span className="presentation-title-dark">Fashion Nova</span>
                          <span className="presentation-title-accent">
                            {locale === "ko" ? "데이터 분석" : "Data Analysis"}
                          </span>
                        </strong>

                        <div className="presentation-meta">
                          <span className="presentation-meta-pill presentation-meta-name">
                            Gideok Min
                          </span>
                          <span className="presentation-meta-pill presentation-meta-date">
                            <strong>{locale === "ko" ? "날짜:" : "Date:"}</strong>{" "}
                            {locale === "ko" ? "2025년 12월" : "December 2025"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                ) : localizedProject.visualStyle === "financial-deck" ? (
                  <div className="financial-preview-shell">
                    <iframe
                      src={getPdfPreviewSrc(localizedProject.visualSrc ?? "")}
                      title={`${localizedProject.title} financial deck preview`}
                      className="financial-preview-frame"
                      loading="lazy"
                    />
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="detail-title">
              <p className="project-kicker">{localizedProject.kicker}</p>
              <h1>{localizedProject.title}</h1>
              <p>{localizedProject.summary}</p>

              <div className="detail-meta">
                <div className="meta-box">
                  <span>{copy.roleSignal}</span>
                  <strong>
                    {localizedProject.roles.map((role) => copy.roleLabels[role]).join(" / ")}
                  </strong>
                </div>

                <div className="meta-box">
                  <span>{copy.timeline}</span>
                  <strong>{localizedProject.date}</strong>
                </div>

                <div className="meta-box">
                  <span>{copy.stack}</span>
                  <strong>{localizedProject.stack.join(" / ")}</strong>
                </div>
              </div>

              {localizedProject.cardDetails?.length ? (
                <div className="detail-quickfacts">
                  {localizedProject.cardDetails.map((detail) => (
                    <div key={`${localizedProject.slug}-${detail.label}`} className="project-card-detail">
                      <span>{detail.label}</span>
                      <strong>{detail.value}</strong>
                    </div>
                  ))}
                </div>
              ) : null}

              {localizedProject.links.length ? (
                <div className="project-actions">
                  {localizedProject.links.map((link, index) => (
                    <a
                      key={`${localizedProject.slug}-${link.href}`}
                      className={`btn${index === 0 ? " primary" : ""}`}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {hasCaseStudies ? (
            <div className={`case-study-layout${panelVisualMode ? " panel-visual-layout" : ""}`}>
              {localizedProject.detailVisual && !panelVisualMode ? (
                <aside className="case-study-sidebar">
                  {renderDetailVisual(localizedProject.detailVisual, "sticky-figure")}
                </aside>
              ) : null}

              <div className="case-study-flow">
                <section className={`case-study-panel snap-panel${panelVisualMode ? " with-panel-visual" : ""}`}>
                  {panelVisualMode && localizedProject.detailVisual && !isPanelVisualHidden(1) ? (
                    <div className="case-study-panel-visual">
                      {renderDetailVisual(localizedProject.detailVisual, "panel-figure")}
                    </div>
                  ) : null}
                  {panelVisualMode && isPanelVisualHidden(1) ? (
                    <div className="case-study-panel-visual case-study-panel-visual-empty" aria-hidden="true" />
                  ) : null}
                  <div className="case-study-panel-copy">
                    <p className="case-study-index">01</p>
                    <p className="case-study-label">{copy.projectContext}</p>
                    <h2>{localizedProject.caseStudyOverviewTitle ?? copy.twoOptimizationProblems}</h2>
                    <p className="case-study-copy">{localizedProject.description}</p>
                  </div>
                </section>

                <section className={`case-study-panel snap-panel${panelVisualMode ? " with-panel-visual" : ""}`}>
                  {panelVisualMode && localizedProject.detailVisual && !isPanelVisualHidden(2) ? (
                    <div className="case-study-panel-visual">
                      {renderDetailVisual(localizedProject.detailVisual, "panel-figure")}
                    </div>
                  ) : null}
                  {panelVisualMode && isPanelVisualHidden(2) ? (
                    <div className="case-study-panel-visual case-study-panel-visual-empty" aria-hidden="true" />
                  ) : null}
                  <div className="case-study-panel-copy">
                    <p className="case-study-index">02</p>
                    <p className="case-study-label">{copy.keyContribution}</p>
                    <h2>{copy.whatIBuilt}</h2>
                    <p className="case-study-copy">{localizedProject.summary}</p>
                    <ul>
                      {localizedProject.ownership.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section className={`case-study-panel snap-panel${panelVisualMode ? " with-panel-visual" : ""}`}>
                  {panelVisualMode && localizedProject.detailVisual && !isPanelVisualHidden(3) ? (
                    <div className="case-study-panel-visual">
                      {renderDetailVisual(localizedProject.detailVisual, "panel-figure")}
                    </div>
                  ) : null}
                  {panelVisualMode && isPanelVisualHidden(3) ? (
                    <div className="case-study-panel-visual case-study-panel-visual-empty" aria-hidden="true" />
                  ) : null}
                  <div className="case-study-panel-copy">
                    <p className="case-study-index">03</p>
                    <p className="case-study-label">{copy.problems}</p>
                    <h2>{localizedProject.caseStudyProblemTitle ?? copy.twoOptimizationProblems}</h2>
                    <div className="problem-list">
                      {localizedProject.problemHighlights?.map((item) => (
                        <article key={item} className="problem-card">
                          <p>{item}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>

                {localizedProject.caseStudies?.map((caseStudy, index) => {
                  const stepNumber = index + 4;

                  return (
                  <section
                    key={caseStudy.title}
                    className={`case-study-panel snap-panel${panelVisualMode ? " with-panel-visual" : ""}`}
                  >
                    {panelVisualMode && caseStudy.visual && !isPanelVisualHidden(stepNumber) ? (
                      <div className="case-study-panel-visual">
                        {renderDetailVisual(caseStudy.visual, "panel-figure")}
                      </div>
                    ) : null}
                    {panelVisualMode && isPanelVisualHidden(stepNumber) ? (
                      <div className="case-study-panel-visual case-study-panel-visual-empty" aria-hidden="true" />
                    ) : null}
                    <div className="case-study-panel-copy">
                      <p className="case-study-index">{String(stepNumber).padStart(2, "0")}</p>
                      <p className="case-study-label">{copy.breakdown}</p>
                      <h2>{caseStudy.title}</h2>

                      <div className="narrative-stack">
                        <article className="narrative-block">
                          <h3>{caseStudy.objectiveLabel ?? copy.objective}</h3>
                          <p>{caseStudy.objective}</p>
                        </article>

                        <article className="narrative-block">
                          <h3>{caseStudy.constraintsLabel ?? copy.constraints}</h3>
                          <ul>
                            {caseStudy.constraints.map((constraint) => (
                              <li key={constraint}>{constraint}</li>
                            ))}
                          </ul>
                        </article>

                        <article className="narrative-block">
                          <h3>{caseStudy.approachLabel ?? copy.approach}</h3>
                          <ul>
                            {caseStudy.approach.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ul>
                        </article>

                        {!panelVisualMode && caseStudy.visual ? (
                          <article className="narrative-block">
                            <h3>{caseStudy.visual.title}</h3>
                            <figure className="detail-figure case-study-figure">
                              <Image
                                src={caseStudy.visual.src}
                                alt={caseStudy.visual.alt}
                                className="detail-figure-image"
                                width={1600}
                                height={1000}
                              />
                              {caseStudy.visual.caption ? (
                                <figcaption>{caseStudy.visual.caption}</figcaption>
                              ) : null}
                            </figure>
                          </article>
                        ) : null}

                        <article className="narrative-block">
                          <h3>{caseStudy.resultsLabel ?? copy.result}</h3>
                          <div className="result-rail">
                            {caseStudy.results.map((result) => (
                              <div key={`${caseStudy.title}-${result.label}`} className="result-item">
                                <span>{result.label}</span>
                                <strong>{result.value}</strong>
                                {result.note ? <p>{result.note}</p> : null}
                              </div>
                            ))}
                          </div>
                        </article>
                      </div>
                    </div>
                  </section>
                  );
                })}

                <section className={`case-study-panel snap-panel${panelVisualMode ? " with-panel-visual" : ""}`}>
                  {panelVisualMode &&
                  localizedProject.detailVisual &&
                  !isPanelVisualHidden((localizedProject.caseStudies?.length ?? 0) + 4) ? (
                    <div className="case-study-panel-visual">
                      {renderDetailVisual(localizedProject.detailVisual, "panel-figure")}
                    </div>
                  ) : null}
                  {panelVisualMode && isPanelVisualHidden((localizedProject.caseStudies?.length ?? 0) + 4) ? (
                    <div className="case-study-panel-visual case-study-panel-visual-empty" aria-hidden="true" />
                  ) : null}
                  <div className="case-study-panel-copy">
                    <p className="case-study-index">
                      {String((localizedProject.caseStudies?.length ?? 0) + 4).padStart(2, "0")}
                    </p>
                    <p className="case-study-label">{copy.takeaway}</p>
                    <h2>{copy.whatILearned}</h2>
                    <p className="case-study-copy">{localizedProject.learned}</p>
                  </div>
                </section>
              </div>
            </div>
          ) : (
            <>
              <div className="detail-section-grid">
                <h2>{copy.problem}</h2>
                <p>{localizedProject.problem}</p>
              </div>

              <div className="detail-section-grid">
                <h2>{copy.whatIOwned}</h2>
                <ul>
                  {localizedProject.ownership.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="detail-section-grid">
                <h2>{copy.solution}</h2>
                <ul>
                  {localizedProject.solution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {localizedProject.detailVisual ? (
                <div className="detail-section-grid">
                  <h2>{localizedProject.detailVisual.title}</h2>
                  {renderDetailVisual(localizedProject.detailVisual)}
                </div>
              ) : null}

              {localizedProject.detailVisuals?.map((visual) => (
                <div key={`${localizedProject.slug}-${visual.title}`} className="detail-section-grid">
                  <h2>{visual.title}</h2>
                  {renderDetailVisual(visual)}
                </div>
              ))}

              {localizedProject.detailSections?.map((section) => (
                <div key={`${localizedProject.slug}-${section.title}`} className="detail-section-grid">
                  <h2>{section.title}</h2>
                  <div className="detail-section-content">
                    {section.body ? <p>{section.body}</p> : null}
                    {section.bullets?.length ? (
                      <ul>
                        {section.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    {section.workflowSteps?.length ? (
                      <div className="workflow-flow" aria-label={`${section.title} workflow`}>
                        {section.workflowSteps.map((step, index) => (
                          <div key={`${section.title}-${step}`} className="workflow-step">
                            <span>{step}</span>
                            {index < section.workflowSteps!.length - 1 ? (
                              <em aria-hidden="true">→</em>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}

              <div className="detail-section-grid">
                <h2>{copy.result}</h2>
                <div className="result-grid">
                  {localizedProject.results.map((result) => (
                    <div key={`${localizedProject.slug}-${result.label}`} className="result-card">
                      <strong>{result.value}</strong>
                      <span>{result.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-section-grid">
                <h2>{copy.whatILearned}</h2>
                <p>{localizedProject.learned}</p>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
