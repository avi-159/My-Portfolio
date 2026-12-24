import Image from "next/image";
import Link from "next/link";
import type { ProjectDTO } from "@/lib/queries";

export default function ProjectCard({ project }: { project: ProjectDTO }) {
  const cover = project.cover ?? undefined;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg dark:border-white/10 dark:bg-slate-900/70 dark:shadow-2xl"
    >
      {/* Visual header */}
      <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800/70">
        {cover ? (
          <Image
            src={cover}
            alt={project.title}
            width={1200}
            height={943}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-full w-full object-cover opacity-95 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100 dark:opacity-85"
            priority={false}
          />
        ) : (
          <div className="flex h-full flex-col justify-between bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-5 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950/60">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-blue-700 dark:text-blue-300">
              {project.tags[0] ?? "Project"}
            </span>
            <div className="text-lg font-semibold leading-snug text-slate-900 dark:text-white">
              {project.metrics[0] ? (
                <div className="flex flex-col">
                  <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {project.metrics[0].value}
                  </span>
                  <span className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {project.metrics[0].label}
                  </span>
                </div>
              ) : (
                project.year
              )}
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
            {project.title}
          </h3>
          <span className="shrink-0 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
            {project.year}
          </span>
        </div>

        <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>

        {/* Tags */}
        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Metrics */}
        {project.metrics.length > 0 && (
          <div className="mt-auto grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
            {project.metrics.slice(0, 2).map((m) => (
              <div key={m.label} className="flex flex-col">
                <span className="text-base font-bold text-slate-900 dark:text-white">
                  {m.value}
                </span>
                <span className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
