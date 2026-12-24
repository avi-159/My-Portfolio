import {
  PROJECTS,
  PROJECTS_BY_SLUG,
  getStaticProjects,
  getStaticTagNames,
  type ProjectDTO,
  type ProjectDetailData,
} from "@/data/projects";

export type { ProjectDTO, ProjectDetailData };

export function getAllProjects(): ProjectDTO[] {
  return getStaticProjects();
}

export function getProjectBySlug(slug: string): ProjectDetailData | null {
  return PROJECTS_BY_SLUG.get(slug) ?? null;
}

export function getAllTagNames(): string[] {
  return getStaticTagNames();
}

export function getAllProjectSlugs(): string[] {
  return PROJECTS.map((p) => p.slug);
}
