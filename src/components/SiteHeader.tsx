"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function getBrandAccent(pathname: string): string {
  if (pathname.startsWith("/projects")) {
    return "from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300";
  }
  if (pathname.startsWith("/about")) {
    return "from-violet-600 to-blue-500 dark:from-violet-400 dark:to-blue-300";
  }
  if (pathname.startsWith("/contact")) {
    return "from-sky-600 to-cyan-500 dark:from-sky-400 dark:to-cyan-300";
  }
  return "from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-300";
}

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const accent = getBrandAccent(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/75 shadow-[0_1px_12px_-4px_rgba(15,23,42,0.08)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-950/70 dark:shadow-none">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3.5">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${accent} text-xs font-bold text-white shadow-sm transition-transform group-hover:scale-105 dark:text-slate-950`}
          >
            AP
          </span>
          <span className="hidden sm:inline">Avinash Pachauri</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-slate-900/5 text-slate-900 dark:bg-white/10 dark:text-white"
                    : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="ml-1.5 pl-1.5 border-l border-slate-200 dark:border-white/10">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
