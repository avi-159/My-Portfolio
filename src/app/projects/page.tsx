import { Suspense } from "react";
import { getAllProjects, getAllTagNames } from "@/lib/queries";
import ProjectsBrowser from "@/components/ProjectsBrowser";

export default function ProjectsPage() {
  const allProjects = getAllProjects();
  const allTags = getAllTagNames();

  return (
    <section className="fade-up">
      <header className="mb-8">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-xs font-medium text-emerald-700 backdrop-blur-sm dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
            aria-hidden="true"
          />
          Verified Case Studies &amp; Builds
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-white">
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
          <div className="rounded-2xl border border-slate-200/80 bg-white/75 p-6 text-sm text-slate-500 backdrop-blur-md dark:border-white/10 dark:bg-slate-900/55 dark:text-slate-400">
            Loading projects…
          </div>
        }
      >
        <ProjectsBrowser allProjects={allProjects} allTags={allTags} />
      </Suspense>
    </section>
  );
}
