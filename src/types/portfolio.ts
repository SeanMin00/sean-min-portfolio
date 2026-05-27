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
};

export type ProjectCaseStudy = {
  title: string;
  objective: string;
  constraints: string[];
  approach: string[];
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
  roles: RecruiterRole[];
  stack: string[];
  ownership: string[];
  metrics: ProjectMetric[];
  problem: string;
  problemHighlights?: string[];
  solution: string[];
  detailVisual?: ProjectDetailVisual;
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
  skillGroups: SkillGroup[];
  contact: ContactBlock;
};
