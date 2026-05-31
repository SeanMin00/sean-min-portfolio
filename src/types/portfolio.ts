export type RoleKey = "all" | "data" | "finance" | "product";

export type RecruiterRole = Exclude<RoleKey, "all">;

export type NavigationItem = {
  label: string;
  href: string;
};

export type ExternalLink = {
  label: string;
  href: string | null;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type SummaryCard = {
  title: string;
  description: string;
  chips: string[];
};

export type RoleSkillCard = {
  title: string;
  description: string;
  chips: string[];
};

export type TimelineItem = {
  date: string;
  title: string;
  subtitle: string;
  href?: string;
};

export type SkillGroup = {
  title: string;
  description: string;
};

export type RoleLens = {
  title: string;
  intro: string;
  whyFit?: string;
  introParagraphs?: string[];
  badges: string[];
  skillCards?: RoleSkillCard[];
  projectOrder: string[];
  entryDescription?: string;
};

export type ContactBlock = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectResult = {
  value: string;
  label: string;
};

export type ProjectDetailVisual = {
  title: string;
  src: string;
  alt: string;
  caption?: string;
  kind?: "image" | "pdf";
};

export type ProjectDetailItem = {
  label: string;
  value: string;
};

export type ProjectDetailSection = {
  title: string;
  body?: string;
  bullets?: string[];
  workflowSteps?: string[];
};

export type ProjectCaseStudy = {
  title: string;
  objectiveLabel?: string;
  objective: string;
  constraintsLabel?: string;
  constraints: string[];
  approachLabel?: string;
  approach: string[];
  visual?: ProjectDetailVisual;
  resultsLabel?: string;
  results: Array<{
    label: string;
    value: string;
    note?: string;
  }>;
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  kicker: string;
  date: string;
  label: string;
  cardDetails?: ProjectDetailItem[];
  visualStyle?: "default" | "presentation" | "financial-deck";
  visualSrc?: string;
  visualAlt?: string;
  liveEmbedUrl?: string;
  liveEmbedScale?: number;
  showDetailVisual?: boolean;
  summary: string;
  description: string;
  featured: boolean;
  featuredRoles?: RecruiterRole[];
  recruiterNote?: string;
  roleRelevance?: Partial<Record<RecruiterRole, string>>;
  roles: RecruiterRole[];
  stack: string[];
  ownership: string[];
  metrics: ProjectMetric[];
  problem: string;
  problemHighlights?: string[];
  caseStudyOverviewTitle?: string;
  caseStudyProblemTitle?: string;
  caseStudyVisualMode?: "sticky" | "panel";
  panelVisualHiddenSteps?: number[];
  solution: string[];
  detailVisual?: ProjectDetailVisual;
  detailVisuals?: ProjectDetailVisual[];
  detailSections?: ProjectDetailSection[];
  caseStudies?: ProjectCaseStudy[];
  results: ProjectResult[];
  learned: string;
  links: ProjectLink[];
};

export type PortfolioData = {
  name: string;
  title: string;
  subtitle: string;
  introLead: string;
  introCopy: string[];
  profileImageAlt: string;
  navigation: NavigationItem[];
  externalLinks: ExternalLink[];
  summaryCards: SummaryCard[];
  education: TimelineItem[];
  certifications: TimelineItem[];
  roleOptions: {
    key: RoleKey;
    label: string;
  }[];
  roleLenses: Record<RoleKey, RoleLens>;
  skillGroups: SkillGroup[];
  contact: ContactBlock;
};
