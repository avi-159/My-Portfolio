import Link from "next/link";
import JourneyTimeline from "@/components/JourneyTimeline";

export default function AboutPage() {
  return (
    <section className="space-y-12 fade-up">
      {/* Intro — Violet / Blue accent */}
      <header>
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/90 px-3 py-1 text-xs font-medium text-violet-700 backdrop-blur-sm dark:border-violet-400/30 dark:bg-violet-500/10 dark:text-violet-300">
          <span
            className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-violet-400"
            aria-hidden="true"
          />
          Background &amp; Growth Trajectory
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl dark:text-white">
          About Me
        </h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
          I’m a QA Test Engineer and Business Analytics graduate who blends
          engineering rigour with data storytelling — building reliable
          automation, validating regulated enterprise systems, and turning
          complex datasets into actionable decisions.
        </p>
      </header>

      {/* Combined Education + Professional Journey */}
      <section
        aria-labelledby="journey-title"
        className="rounded-2xl border border-violet-200/70 bg-white/80 p-6 shadow-[0_8px_28px_-14px_rgba(124,58,237,0.22)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="journey-title"
            className="text-xl font-semibold text-slate-900 dark:text-white"
          >
            Journey timeline (education + professional)
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Hover / tap points for details
          </span>
        </div>

        <div className="mt-4">
          <JourneyTimeline />
        </div>

        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Tracing the path from B.Tech at VIT (2015) through DRDO, Infosys
          enterprise delivery (BDO Unibank &amp; Southern California Edison),
          MSc Business Analytics at University of Galway, and applied AI &amp;
          analytics projects.
        </p>
      </section>

      {/* The journey */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          The journey
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          <div className="rounded-xl border border-violet-200/70 bg-white/80 p-4 shadow-[0_6px_20px_-12px_rgba(124,58,237,0.2)] backdrop-blur-lg transition hover:-translate-y-0.5 hover:border-violet-400/70 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              Engineering roots → DRDO
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Analysed NASA SMAP satellite data to assess soil trafficability
              for military vehicles — first hands-on experience with
              large-scale, decision-critical datasets.
            </p>
          </div>

          <div className="rounded-xl border border-violet-200/70 bg-white/80 p-4 shadow-[0_6px_20px_-12px_rgba(124,58,237,0.2)] backdrop-blur-lg transition hover:-translate-y-0.5 hover:border-violet-400/70 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              Infosys — QA &amp; automation
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Built 50+ Selenium/Java/TestNG scripts and 500+ workflows; cut
              execution time by <strong>70%</strong>, expanded coverage by{" "}
              <strong>40%</strong>, and resolved <strong>100+</strong>{" "}
              production-critical issues.
            </p>
          </div>

          <div className="rounded-xl border border-violet-200/70 bg-white/80 p-4 shadow-[0_6px_20px_-12px_rgba(124,58,237,0.2)] backdrop-blur-lg transition hover:-translate-y-0.5 hover:border-violet-400/70 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              MSc Business Analytics — UoG
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Graduated with 1.1 honours; focused on Big Data, Database Systems,
              forecasting (Airbnb GBM <strong>R² 0.9277</strong>), and Gen-AI
              legal tech.
            </p>
          </div>

          <div className="rounded-xl border border-violet-200/70 bg-white/80 p-4 shadow-[0_6px_20px_-12px_rgba(124,58,237,0.2)] backdrop-blur-lg transition hover:-translate-y-0.5 hover:border-violet-400/70 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              Today &amp; beyond
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Combining quality engineering, SQL/Python analytics, and modern
              automation to ship dependable software and clear, measurable
              outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          Education
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-violet-200/70 bg-white/80 p-5 shadow-[0_6px_22px_-12px_rgba(124,58,237,0.2)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                University of Galway
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                2023 – 2024
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-violet-700 dark:text-violet-300">
              MSc in Business Analytics — 1.1 Honours
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Big Data Analytics, Database Systems, Statistical Techniques for
              Business Analytics, Business Modelling Analytics, Enterprise
              Systems.
            </p>
          </div>

          <div className="rounded-xl border border-violet-200/70 bg-white/80 p-5 shadow-[0_6px_22px_-12px_rgba(124,58,237,0.2)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Vellore Institute of Technology, India
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                2015 – 2019
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-violet-700 dark:text-violet-300">
              BTech in Mechanical Engineering — CGPA 8.3/10
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Strong grounding in systems thinking, quantitative analysis, and
              engineering problem-solving.
            </p>
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="rounded-2xl border border-violet-200/80 bg-gradient-to-br from-white/85 to-violet-50/70 p-6 shadow-sm backdrop-blur-md dark:border-violet-400/20 dark:from-slate-900/70 dark:to-violet-950/40">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Let’s collaborate
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Have a project or role in mind? I’m always up for a good problem
              to solve.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:opacity-95 dark:from-violet-500 dark:to-blue-500"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-slate-300 bg-white/80 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              Contact Me
            </Link>
            <Link
              href="/Avinash_Pachauri.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-300 bg-white/80 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              Download CV
            </Link>
          </div>
        </div>
      </section>
    </section>
  );
}
