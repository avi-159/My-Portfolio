import type { Metadata } from "next";
import Link from "next/link";
import MotionBackground from "@/components/MotionBackground";
import SiteHeader from "@/components/SiteHeader";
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
      <body className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <MotionBackground />
        <SiteHeader />

        <div className="mx-auto max-w-5xl px-6">
          <main className="py-10 md:py-14">{children}</main>

          <footer className="mt-12 flex flex-col gap-2 border-t border-slate-200/80 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-slate-400">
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
