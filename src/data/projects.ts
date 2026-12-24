export type ProjectMetric = {
  label: string;
  value: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectDTO = {
  slug: string;
  title: string;
  summary: string;
  year: number;
  cover: string | null;
  tags: string[];
  metrics: ProjectMetric[];
};

export type ProjectCategory =
  | "QA & Enterprise"
  | "Analytics & ML"
  | "Gen-AI"
  | "Data Engineering";

export type ProjectDetailData = ProjectDTO & {
  category: ProjectCategory;
  client: string;
  role: string;
  featured?: boolean;
  overview: string;
  highlights: string[];
  outcome?: string;
  tableauEmbedUrl?: string;
  links?: ProjectLink[];
};

export const PROJECTS: ProjectDetailData[] = [
  {
    slug: "fraud-detection-cheque-verification",
    title: "Fraud Detection & Automated Cheque Verification",
    client: "BDO Unibank (via Infosys)",
    role: "QA Test Engineer (Test Analyst)",
    category: "QA & Enterprise",
    year: 2022,
    cover: null,
    featured: true,
    summary:
      "Designed, implemented, and validated an Automated Cheque Verification System handling ₱1T+ in annual transactions with MICR recognition, UV security checks, ACH clearing, and BSP regulatory compliance.",
    overview:
      "Led testing and workflow validation for a mission-critical Automated Cheque Verification System at BDO Unibank. The platform processed over ₱1T in annual interbank transactions and required strict accuracy, fraud-prevention controls, and regulatory sign-off from Bangko Sentral ng Pilipinas (BSP).",
    highlights: [
      "Designed and implemented validation logic for MICR recognition, UV security features, and ACH-based clearing handling ₱1T+ in annual transactions.",
      "Built scalable automation modules and end-to-end workflows that reduced manual intervention by 45% and lowered settlement risk across interbank transactions.",
      "Integrated compliance checks directly into the system design to align with Bangko Sentral ng Pilipinas (BSP) regulatory requirements and support regulator-approved deployments.",
    ],
    outcome:
      "Reduced manual intervention by 45% across high-value clearing workflows while meeting BSP regulatory standards for production rollout.",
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
    client: "Southern California Edison (via Infosys)",
    role: "QA Test Engineer (Test Analyst)",
    category: "QA & Enterprise",
    year: 2021,
    cover: null,
    featured: true,
    summary:
      "Engineered role-based access control (RBAC) modules, integrated claims workflows, and automated regression and integration testing for a utility platform serving 15M+ residents.",
    overview:
      "Worked across design, validation, and release readiness for Southern California Edison's enterprise Claims Management System. Focused on secure access governance, end-to-end workflow integrity, and CI-driven regression automation to keep high-impact releases reliable.",
    highlights: [
      "Engineered secure role-based access control (RBAC) modules and integrated claims management workflows, reducing settlement errors by 35%.",
      "Developed and optimized automation frameworks for regression and integration testing, cutting manual testing effort by 40% and improving release reliability by 30%.",
      "Contributed to end-to-end system design and deployment serving 15M+ residents while accelerating delivery timelines through continuous integration practices.",
    ],
    outcome:
      "Delivered a 35% reduction in settlement errors and 40% less manual regression effort for an enterprise platform serving 15M+ residents.",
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
    client: "University of Galway — MSc Business Analytics",
    role: "Data Analyst & ML Modeler",
    category: "Analytics & ML",
    year: 2024,
    cover: null,
    featured: true,
    summary:
      "Demand forecasting model using SQL, Python, and Tableau across booking, review, weather, and event data. Gradient Boosting reached R² 0.9277 to inform pricing and availability strategy.",
    overview:
      "Built an end-to-end forecasting pipeline to predict short-term rental demand by combining operational booking logs with external weather, review sentiment, and local event calendars. Delivered interactive visual insights to support data-driven pricing and capacity decisions.",
    highlights: [
      "Consolidated booking, review, weather, and local event datasets using SQL and Python to capture demand drivers beyond seasonality.",
      "Engineered high-signal features including booking-to-availability ratio, availability trends, event counts, and review sentiment scores.",
      "Trained and evaluated a Gradient Boosting model achieving an R² score of 0.9277, translating findings into pricing and availability recommendations in Tableau.",
    ],
    outcome:
      "Achieved R² 0.9277 with Gradient Boosting, identifying booking-to-availability ratio, event count, and sentiment as key demand predictors.",
    tags: ["Python", "SQL", "Tableau", "Machine Learning", "Forecasting"],
    metrics: [
      { label: "Model R²", value: "0.9277" },
      { label: "Algorithm", value: "GBM" },
    ],
  },
  {
    slug: "casecraft-legal-tech",
    title: "CaseCraft — Gen-AI Legal Tech",
    client: "University of Galway",
    role: "Product & AI Developer",
    category: "Gen-AI",
    year: 2024,
    cover: null,
    featured: false,
    summary:
      "Generative AI solution automating legal document drafting, case summarization, argument generation, and moot court preparation to streamline legal workflows.",
    overview:
      "CaseCraft explores how generative AI and natural language processing can accelerate document-intensive legal research and preparation. The concept focuses on saving time on first drafts and structured case prep while keeping arguments grounded and reviewable.",
    highlights: [
      "Automated core legal workflows including legal document drafting and structured case summarization.",
      "Added argument generation and moot court preparation support to streamline research and practice sessions.",
      "Designed around clear, repeatable prompt workflows tailored to legal practitioners and students.",
    ],
    outcome:
      "Streamlined end-to-end drafting, summarization, and moot court preparation workflows using Gen-AI and NLP.",
    tags: ["Gen-AI", "NLP", "Python", "Legal Tech"],
    metrics: [
      { label: "Domain", value: "Legal Tech" },
      { label: "Core Tech", value: "Gen-AI & NLP" },
    ],
  },
  {
    slug: "customer-behaviour-analysis",
    title: "Customer Behaviour Analysis",
    client: "University of Galway",
    role: "Business Analyst",
    category: "Analytics & ML",
    year: 2024,
    cover: null,
    featured: false,
    summary:
      "Comprehensive analysis of customer buying habits using Python, Tableau, and RapidMiner to inform marketing strategy and business decision-making.",
    overview:
      "Analyzed customer purchasing behaviour to uncover recurring buying patterns, high-value segments, and opportunities to sharpen marketing and retention efforts. Combined statistical exploration with clear visual storytelling for non-technical stakeholders.",
    highlights: [
      "Cleaned and analyzed customer transaction and behavioural datasets using Python and RapidMiner.",
      "Built Tableau visualizations highlighting purchasing patterns and segment-level trends.",
      "Translated analytical findings into practical recommendations for marketing strategy and decision-making.",
    ],
    outcome:
      "Turned raw buying-habit data into clear, stakeholder-ready Tableau insights supporting marketing and product strategy.",
    tags: ["Python", "Tableau", "RapidMiner", "Analytics"],
    metrics: [
      { label: "Toolkit", value: "Python · Tableau" },
      { label: "Focus", value: "Buying Habits" },
    ],
  },
  {
    slug: "brazilian-ecommerce-analysis",
    title: "Olist E-Commerce Ecosystem Analysis",
    client: "Independent Portfolio Project",
    role: "Data Engineer & BI Analyst",
    category: "Data Engineering",
    year: 2024,
    cover: "/olist-cover.webp",
    featured: false,
    summary:
      "End-to-end data engineering and analytics pipeline processing 100k+ orders across 9 relational tables, with modular Python ETL, SQL KPI modeling, and an interactive Tableau Public dashboard.",
    overview:
      "Refactored an exploratory notebook into a modular Python ETL pipeline processing 100k+ Brazilian e-commerce orders from the Olist dataset. Cleaned 9 relational tables, translated Portuguese category attributes, fixed payment-join duplications, and published an interactive Tableau dashboard.",
    highlights: [
      "Processed 100k+ orders across 9 relational tables through a modular Python ETL pipeline instead of an ad-hoc notebook.",
      "Translated Portuguese attributes and resolved payment-join duplications that previously inflated reported revenue by 15%.",
      "Built SQL schemas for business KPIs and an interactive Tableau Public dashboard tracking logistics efficiency and geographic market share.",
    ],
    outcome:
      "Identified and corrected a 15% revenue discrepancy caused by payment-join duplications across raw order tables.",
    tags: ["Python", "SQL", "Tableau", "ETL"],
    metrics: [
      { label: "Dataset Size", value: "100k+ Orders" },
      { label: "Revenue Fix", value: "15% Gap Found" },
    ],
    tableauEmbedUrl:
      "https://public.tableau.com/views/OList_analysis/Dashboard1?:language=en-US&:display_count=n&:showVizHome=no&:embed=yes",
    links: [
      {
        label: "Open Tableau Public Dashboard",
        href: "https://public.tableau.com/views/OList_analysis/Dashboard1",
      },
    ],
  },
];

export const PROJECTS_BY_SLUG = new Map(PROJECTS.map((p) => [p.slug, p]));

export function toProjectDTO(p: ProjectDetailData): ProjectDTO {
  return {
    slug: p.slug,
    title: p.title,
    summary: p.summary,
    year: p.year,
    cover: p.cover,
    tags: [...p.tags].sort(),
    metrics: p.metrics,
  };
}

export function getStaticProjects(): ProjectDTO[] {
  return [...PROJECTS]
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))
    .map(toProjectDTO);
}

export function getStaticTagNames(): string[] {
  return Array.from(new Set(PROJECTS.flatMap((p) => p.tags))).sort();
}

export function getFeaturedProjects(): ProjectDetailData[] {
  return PROJECTS.filter((p) => p.featured);
}
