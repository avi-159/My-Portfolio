import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  type ProjectDetailData,
} from "@/lib/queries";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

function getCategoryTheme(category: ProjectDetailData["category"]) {
  switch (category) {
    case "QA & Enterprise":
      return {
        badge:
          "border-emerald-200 bg-emerald-50/90 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300",
        dot: "bg-emerald-500 dark:bg-emerald-400",
        outcomeBox:
          "border-emerald-200 bg-emerald-50/80 dark:border-emerald-400/25 dark:bg-emerald-500/10",
        outcomeTitle: "text-emerald-800 dark:text-emerald-300",
      };
    case "Gen-AI":
      return {
        badge:
          "border-violet-200 bg-violet-50/90 text-violet-700 dark:border-violet-400/30 dark:bg-violet-500/10 dark:text-violet-300",
        dot: "bg-violet-500 dark:bg-violet-400",
        outcomeBox:
          "border-violet-200 bg-violet-50/80 dark:border-violet-400/25 dark:bg-violet-500/10",
        outcomeTitle: "text-violet-800 dark:text-violet-300",
      };
    case "Data Engineering":
      return {
        badge:
          "border-amber-200 bg-amber-50/90 text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300",
        dot: "bg-amber-500 dark:bg-amber-400",
        outcomeBox:
          "border-amber-200 bg-amber-50/80 dark:border-amber-400/25 dark:bg-amber-500/10",
        outcomeTitle: "text-amber-900 dark:text-amber-300",
      };
    default:
      return {
        badge:
          "border-blue-200 bg-blue-50/90 text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300",
        dot: "bg-blue-500 dark:bg-blue-400",
        outcomeBox:
          "border-blue-200 bg-blue-50/80 dark:border-blue-400/25 dark:bg-blue-500/10",
        outcomeTitle: "text-blue-800 dark:text-blue-300",
      };
  }
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return notFound();

  const theme = getCategoryTheme(project.category);

  return (
    <article className="space-y-10 fade-up">
      {/* Back link */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          ← Back to Projects
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`rounded-full border px-3 py-1 font-medium backdrop-blur-sm ${theme.badge}`}
          >
            {project.category}
          </span>
          <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 font-mono text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            {project.year}
          </span>
        </div>

        <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl dark:text-white">
          {project.title}
        </h1>

        <p className="text-sm text-slate-600 dark:text-slate-400">
          <span className="font-medium text-slate-900 dark:text-slate-200">
            {project.client}
          </span>{" "}
          · {project.role}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200/80 bg-white/75 px-3 py-1 text-xs font-medium text-slate-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Optional cover image */}
      {project.cover && (
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 shadow-sm dark:border-white/10 dark:bg-slate-900">
          <Image
            src={project.cover}
            alt={project.title}
            width={1200}
            height={943}
            sizes="(max-width: 1024px) 100vw, 976px"
            className="h-auto w-full object-cover"
            priority
          />
        </div>
      )}

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left: Narrative & Highlights */}
        <div className="space-y-8 lg:col-span-2">
          <section className="rounded-2xl border border-slate-200/90 bg-white/82 p-6 shadow-[0_8px_26px_-12px_rgba(37,99,235,0.18)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Overview
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
              {project.overview}
            </p>
          </section>

          {project.highlights.length > 0 && (
            <section className="rounded-2xl border border-slate-200/90 bg-white/82 p-6 shadow-[0_8px_26px_-12px_rgba(37,99,235,0.18)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Key Contributions
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.tableauEmbedUrl && (
            <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-slate-900/55">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                  Interactive Business Dashboard
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Explore logistics efficiency and geographic market share.
                </p>
              </div>
              <iframe
                src={project.tableauEmbedUrl}
                title={`${project.title} Tableau Dashboard`}
                loading="lazy"
                className="aspect-[16/9] w-full border-0"
              />
            </section>
          )}
        </div>

        {/* Right: Metrics, Outcome, Links */}
        <aside className="space-y-6">
          {project.metrics.length > 0 && (
            <div className="rounded-2xl border border-slate-200/90 bg-white/82 p-6 shadow-[0_8px_26px_-12px_rgba(37,99,235,0.18)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Key Metrics
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {project.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <span className="text-xl font-bold text-slate-900 dark:text-white">
                      {m.value}
                    </span>
                    <span className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.outcome && (
            <div
              className={`rounded-2xl border p-6 backdrop-blur-md ${theme.outcomeBox}`}
            >
              <h3 className={`text-base font-semibold ${theme.outcomeTitle}`}>
                Key Outcome
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {project.outcome}
              </p>
            </div>
          )}

          {project.links && project.links.length > 0 && (
            <div className="rounded-2xl border border-slate-200/90 bg-white/82 p-6 shadow-[0_8px_26px_-12px_rgba(37,99,235,0.18)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Project Links
              </h3>
              <div className="mt-4 space-y-2.5">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/90 p-3 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
