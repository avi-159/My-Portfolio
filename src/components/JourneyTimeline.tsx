"use client";

import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceDot,
} from "recharts";

type Category = "Education" | "Work" | "Project";

export type JourneyMilestone = {
  year: number;
  title: string;
  blurb: string;
  category: Category;
  value: number;
  link?: string;
};

const data: JourneyMilestone[] = [
  {
    year: 2015,
    title: "B.Tech (VIT)",
    blurb:
      "Started B.Tech in Mechanical Engineering at VIT (CGPA 8.3/10). Built foundations in systems thinking and problem-solving.",
    category: "Education",
    value: 10,
  },
  {
    year: 2018,
    title: "DRDO Internship",
    blurb:
      "Analysed NASA SMAP satellite data to assess terrain mobility for military vehicles — first exposure to large-scale, decision-critical data.",
    category: "Work",
    value: 25,
  },
  {
    year: 2019,
    title: "Infosys — Test Analyst",
    blurb:
      "Joined Infosys; built Selenium/Java/TestNG automation frameworks, 500+ end-to-end workflows, and QA processes across banking and energy.",
    category: "Work",
    value: 42,
  },
  {
    year: 2021,
    title: "Claims Management (SCE)",
    blurb:
      "RBAC & claims workflows for 15M+ residents: 35% fewer settlement errors, 40% less manual testing, and 30% higher release reliability.",
    category: "Project",
    value: 56,
    link: "/projects/claims-management-system",
  },
  {
    year: 2022,
    title: "Fraud Detection (BDO Unibank)",
    blurb:
      "Automated Cheque Verification System handling ₱1T+ annually with MICR/UV checks, BSP compliance, and 45% less manual intervention.",
    category: "Project",
    value: 68,
    link: "/projects/fraud-detection-cheque-verification",
  },
  {
    year: 2023,
    title: "MSc Business Analytics (UoG)",
    blurb:
      "First-class (1.1) honours at University of Galway — Big Data Analytics, Database Systems, Statistical Techniques & Business Modelling.",
    category: "Education",
    value: 78,
  },
  {
    year: 2024,
    title: "Airbnb Demand (GBM R² 0.9277)",
    blurb:
      "Integrated booking, review, weather, and event data with SQL, Python, and Tableau for demand forecasting and pricing insights.",
    category: "Project",
    value: 88,
    link: "/projects/airbnb-demand-prediction",
  },
  {
    year: 2024.5,
    title: "CaseCraft (Gen-AI Legal Tech)",
    blurb:
      "Automates drafting, case summarization, argument generation, and moot court prep using Gen-AI and NLP.",
    category: "Project",
    value: 92,
    link: "/projects/casecraft-legal-tech",
  },
  {
    year: 2026,
    title: "Today",
    blurb:
      "Combining enterprise QA automation expertise with business analytics and AI to deliver reliable, measurable outcomes.",
    category: "Work",
    value: 96,
  },
];

const catColor: Record<Category, string> = {
  Education: "#3b82f6", // blue-500
  Work: "#10b981", // emerald-500
  Project: "#8b5cf6", // violet-500
};

type ThemeTooltipProps = {
  active?: boolean;
  payload?: ReadonlyArray<{ payload: JourneyMilestone }>;
};

function ThemeTooltip({ active, payload }: ThemeTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const m = payload[0].payload;

  return (
    <div className="max-w-[320px] rounded-xl border border-slate-200 bg-white/95 p-3 text-xs text-slate-700 shadow-xl backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/95 dark:text-slate-200">
      <div className="flex items-center gap-2">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: catColor[m.category] }}
        />
        <div className="font-semibold text-slate-900 dark:text-slate-100">
          {Math.floor(m.year)} — {m.title}
        </div>
      </div>
      <div className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
        {m.blurb}
      </div>
      {m.link && (
        <div className="mt-2">
          <a
            href={m.link}
            className="text-[11px] font-medium text-blue-600 underline hover:opacity-80 dark:text-blue-400"
          >
            View project →
          </a>
        </div>
      )}
    </div>
  );
}

function Legend() {
  const items: { name: Category; color: string }[] = [
    { name: "Education", color: catColor.Education },
    { name: "Work", color: catColor.Work },
    { name: "Project", color: catColor.Project },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
      {items.map((it) => (
        <span key={it.name} className="inline-flex items-center gap-2">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: it.color }}
          />
          {it.name}
        </span>
      ))}
    </div>
  );
}

export default function JourneyTimeline({
  milestones = data,
  height = 280,
}: {
  milestones?: JourneyMilestone[];
  height?: number;
}) {
  return (
    <div className="w-full">
      <div className="mb-3">
        <Legend />
      </div>

      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={milestones}
            margin={{ top: 10, right: 16, bottom: 8, left: 0 }}
          >
            <defs>
              <linearGradient id="journey-fill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  style={{ stopColor: "var(--chart-fill-start)" }}
                  stopOpacity={0.28}
                />
                <stop
                  offset="100%"
                  style={{ stopColor: "var(--chart-fill-start)" }}
                  stopOpacity={0.03}
                />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="var(--chart-grid)" vertical={false} />

            <XAxis
              dataKey="year"
              type="number"
              domain={["dataMin - 0.3", "dataMax + 0.3"]}
              tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
              axisLine={{ stroke: "var(--chart-axis-line)" }}
              tickLine={{ stroke: "var(--chart-axis-line)" }}
              allowDecimals={false}
            />
            <YAxis domain={[0, 100]} hide />

            <Tooltip content={<ThemeTooltip />} />

            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--chart-stroke)"
              strokeWidth={2}
              fill="url(#journey-fill)"
              activeDot={{ r: 5, strokeWidth: 0 }}
            />

            {milestones.map((m, idx) => (
              <ReferenceDot
                key={`${m.year}-${idx}`}
                x={m.year}
                y={m.value}
                r={5}
                fill={catColor[m.category]}
                stroke="var(--chart-dot-stroke)"
                strokeWidth={1.5}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
