import { Suspense } from "react";
import { getAllProjects, getAllTagNames } from "@/lib/queries";
import ProjectsBrowser from "@/components/ProjectsBrowser";

export const revalidate = 0;

export default async function ProjectsPage() {
  const [allProjects, allTags] = await Promise.all([
    getAllProjects(),
    getAllTagNames(),
  ]);

  return (
    <section>
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl dark:text-white">
          Projects
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
          Selected enterprise QA automation, banking &amp; utilities systems,
          machine learning, Gen-AI, and analytics projects. Search or filter by
          technology and domain tags.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
            Loading projects…
          </div>
        }
      >
        <ProjectsBrowser allProjects={allProjects} allTags={allTags} />
      </Suspense>
    </section>
  );
}
