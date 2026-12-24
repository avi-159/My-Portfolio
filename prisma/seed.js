/**
 * Prisma seed (PostgreSQL) — safe to re-run.
 * - By default, UPSERTS the real projects below and does not delete unrelated rows.
 * - To wipe existing dummy/old projects first, run:
 *   SEED_RESET=1 node prisma/seed.js
 * - Keep this list in sync with src/data/projects.ts.
 */

/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/** @type {{
 *  slug: string;
 *  title: string;
 *  summary: string;
 *  year: number;
 *  cover: string | null;
 *  tags: string[];
 *  metrics: { label: string; value: string }[];
 * }[]} */
const DATA = [
  {
    slug: "fraud-detection-cheque-verification",
    title: "Fraud Detection & Automated Cheque Verification",
    summary:
      "Designed, implemented, and validated an Automated Cheque Verification System handling ₱1T+ in annual transactions with MICR recognition, UV security checks, ACH clearing, and BSP regulatory compliance.",
    year: 2022,
    cover: null,
    tags: [
      "QA Automation",
      "Selenium",
      "Java",
      "TestNG",
      "SQL",
      "Banking",
      "Compliance",
    ],
    metrics: [
      { label: "Annual Volume", value: "₱1T+" },
      { label: "Manual Effort", value: "-45%" },
      { label: "Regulatory", value: "BSP Aligned" },
    ],
  },
  {
    slug: "claims-management-system",
    title: "Claims Management System & RBAC Security",
    summary:
      "Engineered role-based access control (RBAC) modules, integrated claims workflows, and automated regression and integration testing for a utility platform serving 15M+ residents.",
    year: 2021,
    cover: null,
    tags: [
      "QA Automation",
      "Selenium",
      "Java",
      "TestNG",
      "RBAC",
      "CI/CD",
      "Energy",
    ],
    metrics: [
      { label: "Residents Served", value: "15M+" },
      { label: "Settlement Errors", value: "-35%" },
      { label: "Manual Testing", value: "-40%" },
      { label: "Release Reliability", value: "+30%" },
    ],
  },
  {
    slug: "airbnb-demand-prediction",
    title: "Airbnb Demand Prediction",
    summary:
      "Demand forecasting model using SQL, Python, and Tableau across booking, review, weather, and event data. Gradient Boosting reached R² 0.9277 to inform pricing and availability strategy.",
    year: 2024,
    cover: null,
    tags: ["Python", "SQL", "Tableau", "Machine Learning", "Forecasting"],
    metrics: [
      { label: "Model R²", value: "0.9277" },
      { label: "Algorithm", value: "GBM" },
    ],
  },
  {
    slug: "casecraft-legal-tech",
    title: "CaseCraft — Gen-AI Legal Tech",
    summary:
      "Generative AI solution automating legal document drafting, case summarization, argument generation, and moot court preparation to streamline legal workflows.",
    year: 2024,
    cover: null,
    tags: ["Gen-AI", "NLP", "Python", "Legal Tech"],
    metrics: [
      { label: "Domain", value: "Legal Tech" },
      { label: "Core Tech", value: "Gen-AI & NLP" },
    ],
  },
  {
    slug: "customer-behaviour-analysis",
    title: "Customer Behaviour Analysis",
    summary:
      "Comprehensive analysis of customer buying habits using Python, Tableau, and RapidMiner to inform marketing strategy and business decision-making.",
    year: 2024,
    cover: null,
    tags: ["Python", "Tableau", "RapidMiner", "Analytics"],
    metrics: [
      { label: "Toolkit", value: "Python · Tableau" },
      { label: "Focus", value: "Buying Habits" },
    ],
  },
  {
    slug: "brazilian-ecommerce-analysis",
    title: "Olist E-Commerce Ecosystem Analysis",
    summary:
      "End-to-end data engineering and analytics pipeline processing 100k+ orders across 9 relational tables, with modular Python ETL, SQL KPI modeling, and an interactive Tableau Public dashboard.",
    year: 2024,
    cover: "/olist-cover.webp",
    tags: ["Python", "SQL", "Tableau", "ETL"],
    metrics: [
      { label: "Dataset Size", value: "100k+ Orders" },
      { label: "Revenue Fix", value: "15% Gap Found" },
    ],
  },
];

const SHOULD_RESET = process.env.SEED_RESET === "1";

async function ensureTag(name) {
  return prisma.tag.upsert({
    where: { name },
    update: {},
    create: { name },
  });
}

async function syncProject(p) {
  const tags = await Promise.all((p.tags ?? []).map(ensureTag));

  const project = await prisma.project.upsert({
    where: { slug: p.slug },
    update: {
      title: p.title,
      summary: p.summary,
      year: p.year,
      cover: p.cover ?? null,
      updatedAt: new Date(),
    },
    create: {
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      year: p.year,
      cover: p.cover ?? null,
    },
  });

  await prisma.projectTag.deleteMany({ where: { projectId: project.id } });
  if (tags.length) {
    await prisma.projectTag.createMany({
      data: tags.map((t) => ({ projectId: project.id, tagId: t.id })),
    });
  }

  await prisma.metric.deleteMany({ where: { projectId: project.id } });
  if (p.metrics?.length) {
    await prisma.metric.createMany({
      data: p.metrics.map((m) => ({
        label: m.label,
        value: m.value,
        projectId: project.id,
      })),
    });
  }

  return project;
}

async function validateData() {
  const slugs = new Set();
  for (const p of DATA) {
    if (!p.slug || !p.title) {
      throw new Error(
        `Each project needs at least 'slug' and 'title'. Offender: ${JSON.stringify(p)}`
      );
    }
    if (slugs.has(p.slug)) {
      throw new Error(`Duplicate slug "${p.slug}" in DATA. Slugs must be unique.`);
    }
    slugs.add(p.slug);
  }
}

async function resetAll() {
  console.log("Resetting tables: Metric, ProjectTag, Project, Tag...");
  await prisma.metric.deleteMany({});
  await prisma.projectTag.deleteMany({});
  await prisma.project.deleteMany({});
  await prisma.tag.deleteMany({});
  console.log("Reset complete.");
}

async function main() {
  await validateData();

  if (SHOULD_RESET) {
    await resetAll();
  }

  console.log(`Seeding ${DATA.length} project(s)...`);
  for (const p of DATA) {
    console.log(`-> ${p.slug}`);
    await syncProject(p);
  }

  const [pc, tc, mc] = await Promise.all([
    prisma.project.count(),
    prisma.tag.count(),
    prisma.metric.count(),
  ]);

  console.log(
    `Seed finished. Totals -> Projects: ${pc}, Tags: ${tc}, Metrics: ${mc}`
  );
}

main()
  .catch((e) => {
    console.error("Seed crashed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
