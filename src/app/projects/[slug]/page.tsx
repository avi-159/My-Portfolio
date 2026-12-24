import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/queries";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return notFound();

  return (
    <article className="space-y-10">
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
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-medium text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
            {project.category}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            {project.year}
          </span>
        </div>

        <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-5xl dark:text-white">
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
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Optional cover image */}
      {project.cover && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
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
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Overview
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
              {project.overview}
            </p>
          </section>

          {project.highlights.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Key Contributions
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.tableauEmbedUrl && (
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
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
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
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
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6 dark:border-blue-500/20 dark:bg-blue-500/10">
              <h3 className="text-base font-semibold text-blue-800 dark:text-blue-300">
                Key Outcome
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {project.outcome}
              </p>
            </div>
          )}

          {project.links && project.links.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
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
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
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
