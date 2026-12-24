import { prisma } from "@/lib/db";
import {
  PROJECTS_BY_SLUG,
  getStaticProjects,
  getStaticTagNames,
  type ProjectDTO,
  type ProjectDetailData,
} from "@/data/projects";

export type { ProjectDTO, ProjectDetailData };

function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export async function getAllProjects(): Promise<ProjectDTO[]> {
  if (!hasDatabaseUrl()) {
    return getStaticProjects();
  }

  try {
    const rows = await prisma.project.findMany({
      orderBy: [{ year: "desc" }, { title: "asc" }],
      include: {
        metrics: true,
        tags: { include: { tag: true } },
      },
    });

    if (rows.length === 0) {
      return getStaticProjects();
    }

    return rows.map((p) => ({
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      year: p.year,
      cover: p.cover,
      tags: p.tags.map((pt) => pt.tag.name).sort(),
      metrics: p.metrics.map((m) => ({ label: m.label, value: m.value })),
    }));
  } catch (err) {
    console.warn(
      "[queries] Falling back to static project catalog:",
      err instanceof Error ? err.message : err
    );
    return getStaticProjects();
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectDetailData | null> {
  const staticDetail = PROJECTS_BY_SLUG.get(slug);

  if (!hasDatabaseUrl()) {
    return staticDetail ?? null;
  }

  try {
    const p = await prisma.project.findUnique({
      where: { slug },
      include: {
        metrics: true,
        tags: { include: { tag: true } },
      },
    });

    if (!p) {
      return staticDetail ?? null;
    }

    const dto: ProjectDTO = {
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      year: p.year,
      cover: p.cover,
      tags: p.tags.map((pt) => pt.tag.name).sort(),
      metrics: p.metrics.map((m) => ({ label: m.label, value: m.value })),
    };

    if (staticDetail) {
      return { ...staticDetail, ...dto };
    }

    return {
      ...dto,
      category: "Analytics & ML",
      client: "Portfolio Project",
      role: "Contributor",
      overview: p.summary,
      highlights: [],
    };
  } catch (err) {
    console.warn(
      `[queries] Falling back to static project detail for "${slug}":`,
      err instanceof Error ? err.message : err
    );
    return staticDetail ?? null;
  }
}

export async function getAllTagNames(): Promise<string[]> {
  if (!hasDatabaseUrl()) {
    return getStaticTagNames();
  }

  try {
    const tags = await prisma.tag.findMany({ select: { name: true } });
    if (tags.length === 0) {
      return getStaticTagNames();
    }
    return tags.map((t) => t.name).sort();
  } catch (err) {
    console.warn(
      "[queries] Falling back to static tags:",
      err instanceof Error ? err.message : err
    );
    return getStaticTagNames();
  }
}
