import Link from "next/link";
import { getFeaturedProjects } from "@/data/projects";

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <section className="space-y-12">
      {/* 1) HERO */}
      <div className="grid gap-8">
        <div>
          <p className="mb-3 inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
            QA Automation · Enterprise Systems · Business Analytics
          </p>
          <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-6xl dark:text-white">
            Engineer. Analyst. Problem Solver. Storyteller.
          </h1>

          <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
            I’m Avinash Pachauri — a QA Test Engineer (3+ years at Infosys) and
            MSc Business Analytics graduate (1.1, University of Galway). I build
            scalable test automation, validate mission-critical enterprise
            systems, and turn complex data into clear, measurable decisions.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100 dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:bg-white/10"
            >
              Contact Me
            </Link>
            <Link
              href="/Avinash_Pachauri.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100 dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:bg-white/10"
            >
              Download CV
            </Link>
          </div>
        </div>
      </div>

      {/* AT A GLANCE */}
      <section
        aria-labelledby="glance-title"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-sm"
      >
        <h2
          id="glance-title"
          className="text-sm font-semibold text-slate-900 dark:text-slate-200"
        >
          At a glance
        </h2>
        <ul className="mt-2 grid gap-2 text-sm text-slate-600 md:grid-cols-3 dark:text-slate-300">
          <li>
            • 3+ years delivering QA automation &amp; enterprise testing across
            banking &amp; energy
          </li>
          <li>
            • QA &amp; Automation: Selenium (Java), TestNG, Playwright, Postman,
            Jenkins
          </li>
          <li>• Analytics &amp; BI: SQL, Python, Tableau, Excel, Forecasting</li>
        </ul>
      </section>

      {/* 2) STORY TEASER */}
      <section
        aria-labelledby="story-title"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-sm"
      >
        <h2
          id="story-title"
          className="text-xl font-semibold text-slate-900 dark:text-white"
        >
          My Path So Far
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
          My journey started analysing NASA SMAP satellite data at DRDO to
          assess terrain mobility for military vehicles. At Infosys, I designed
          50+ end-to-end automation scripts, documented 500+ workflows, and led
          testing for high-volume fraud detection (BDO Unibank) and claims
          management (Southern California Edison). I followed that with an MSc
          in Business Analytics at the University of Galway, applying SQL,
          Python, forecasting, and Gen-AI to real-world problems.
        </p>
        <div className="mt-4">
          <Link
            href="/about"
            className="inline-flex items-center text-sm font-medium text-blue-600 hover:underline dark:text-slate-300"
          >
            Read my full story →
          </Link>
        </div>
      </section>

      {/* 3) QUICK STATS */}
      <section aria-labelledby="quick-stats-title">
        <h2
          id="quick-stats-title"
          className="text-xl font-semibold text-slate-900 dark:text-white"
        >
          Quick Stats
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {[
            { value: "3+ years", label: "QA & enterprise testing" },
            { value: "70%", label: "Execution time reduced" },
            { value: "100+", label: "Production issues resolved" },
            { value: "40%", label: "System coverage expanded" },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-sm"
            >
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {m.value}
              </div>
              <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4) FEATURED PROJECTS */}
      <section aria-labelledby="projects-title">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="projects-title"
            className="text-xl font-semibold text-slate-900 dark:text-white"
          >
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-slate-300"
          >
            View all projects →
          </Link>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-500/50 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-sm dark:hover:bg-white/10"
              aria-label={project.title}
            >
              <span className="text-xs font-medium text-blue-700 dark:text-blue-300">
                {project.category}
              </span>
              <h3 className="mt-1.5 font-semibold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                {project.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">
                {project.summary}
              </p>
              <p className="mt-auto pt-4 text-xs text-slate-500 dark:text-slate-400">
                {project.tags.slice(0, 4).join(" · ")}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 5) SKILLS SNAPSHOT */}
      <section aria-labelledby="skills-title">
        <h2
          id="skills-title"
          className="text-xl font-semibold text-slate-900 dark:text-white"
        >
          Skills Snapshot
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <ul className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <li>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                QA &amp; Testing:
              </span>{" "}
              Manual, Regression, System Integration, UAT, Test Planning, API
              Testing, SQL/MySQL Validation
            </li>
            <li>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                Test Automation:
              </span>{" "}
              Selenium WebDriver (Java), TestNG, Playwright, Jenkins CI/CD
            </li>
            <li>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                Tools &amp; Processes:
              </span>{" "}
              Postman, HP ALM, Jira, Git, SoapUI/RestAssured, Agile &amp; Scrum
            </li>
          </ul>
          <ul className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <li>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                Data &amp; BI:
              </span>{" "}
              SQL, Tableau, Excel, ETL concepts, KPI monitoring
            </li>
            <li>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                Python:
              </span>{" "}
              Pandas, NumPy, Matplotlib, predictive modeling &amp; forecasting
            </li>
            <li>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                Core Strengths:
              </span>{" "}
              Root-cause analysis, defect management, stakeholder communication,
              cross-functional delivery
            </li>
          </ul>
        </div>
      </section>

      {/* 6) ACHIEVEMENTS STRIP */}
      <section
        aria-labelledby="achievements-title"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-sm"
      >
        <h2
          id="achievements-title"
          className="text-xl font-semibold text-slate-900 dark:text-white"
        >
          Achievements
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "President's Award (Silver) — Innovation & Entrepreneurship",
            "Medtronic Grand Challenge — Finalist (LifeLink)",
            "Infosys Top 5% — Training",
            "INSTA Award — Project Delivery",
          ].map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              {badge}
            </span>
          ))}
        </div>
      </section>

      {/* 7) CONTACT BANNER */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Have a project or role in mind?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Let’s talk — I usually reply within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              Contact Me
            </Link>
            <Link
              href="/Avinash_Pachauri.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100 dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:bg-white/10"
            >
              Download CV
            </Link>
          </div>
        </div>
      </section>
    </section>
  );
}
