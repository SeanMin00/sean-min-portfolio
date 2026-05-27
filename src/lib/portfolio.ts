import { projects } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

export function getProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProject(): Project {
  const featuredProject = projects.find((project) => project.featured);

  if (!featuredProject) {
    throw new Error("A featured project is required for the portfolio homepage.");
  }

  return featuredProject;
}

