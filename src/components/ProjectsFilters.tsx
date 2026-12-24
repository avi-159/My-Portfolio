"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Props = {
  allTags: string[];
};

function useDebounced<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function ProjectsFilters({ allTags }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const [q, setQ] = useState(sp.get("q") ?? "");
  const [selected, setSelected] = useState<string[]>(
    (sp.get("tags") ?? "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
  );

  const debouncedQ = useDebounced(q, 300);

  useEffect(() => {
    const params = new URLSearchParams(sp.toString());
    if (debouncedQ) {
      params.set("q", debouncedQ);
    } else {
      params.delete("q");
    }
    if (selected.length > 0) {
      params.set("tags", selected.join(","));
    } else {
      params.delete("tags");
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQ, selected]);

  function toggle(tag: string) {
    setSelected((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  function clearAll() {
    setQ("");
    setSelected([]);
  }

  const hasActive = q.length > 0 || selected.length > 0;
  const tagSet = useMemo(() => new Set(selected), [selected]);

  return (
    <div className="mb-6 rounded-2xl border border-emerald-200/75 bg-white/80 p-4 shadow-[0_6px_22px_-12px_rgba(5,150,105,0.2)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects (title, summary, tags)…"
          className="w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-400"
          aria-label="Search projects"
        />

        {hasActive && (
          <button
            type="button"
            onClick={clearAll}
            className="shrink-0 rounded-xl border border-slate-300 bg-white/90 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            Clear
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {allTags.map((tag) => {
          const active = tagSet.has(tag);
          return (
            <button
              type="button"
              key={tag}
              onClick={() => toggle(tag)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                active
                  ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950"
                  : "border-slate-300 bg-white/80 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/10"
              }`}
              aria-pressed={active}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}
