import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avinash Pachauri — Portfolio",
  description:
    "QA Test Engineer & Business Analytics portfolio showcasing automation, enterprise systems, machine learning, and data storytelling projects.",
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored === "light" || stored === "dark" ? stored : (prefersDark ? "dark" : "light");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.style.colorScheme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.style.colorScheme = "light";
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-5xl px-6 py-6">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-white/10">
            <Link
              className="text-base font-semibold tracking-tight text-slate-900 dark:text-white"
              href="/"
            >
              Avinash Pachauri
            </Link>
            <nav
              className="flex items-center gap-5 text-sm text-slate-700 dark:text-slate-300"
              aria-label="Primary"
            >
              <Link
                href="/projects"
                className="transition hover:text-slate-900 hover:underline dark:hover:text-white"
              >
                Projects
              </Link>
              <Link
                href="/about"
                className="transition hover:text-slate-900 hover:underline dark:hover:text-white"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="transition hover:text-slate-900 hover:underline dark:hover:text-white"
              >
                Contact
              </Link>
              <ThemeToggle />
            </nav>
          </header>

          <main className="py-10">{children}</main>

          <footer className="mt-12 flex flex-col gap-2 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-slate-400">
            <span>
              © {new Date().getFullYear()} Avinash Pachauri · QA Automation &amp;
              Business Analytics
            </span>
            <Link
              href="/contact"
              className="transition hover:text-slate-900 hover:underline dark:hover:text-white"
            >
              Get in touch
            </Link>
          </footer>
        </div>
      </body>
    </html>
  );
}
