export type CurrentFocusItem = {
  title: string;
  summary: string;
  topics?: string;
};

export type Experience = {
  title: string;
  org: string;
  period: string;
  location: string;
  points: string[];
};

export type ProjectGroup = "featured" | "additional" | "archive";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  meta: string;
  href?: string;
  githubHref?: string;
  hrefText?: string;
  imgSrc?: string;
  imgAlt?: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export const profile = {
  name: "Sean Wotherspoon",
  location: "Metro Vancouver, BC",
  email: "seangwotherspoon3@gmail.com",
  github: "https://github.com/Seanspoons",
  linkedIn: "https://linkedin.com/in/sean-wotherspoon",
  resume: "/Sean_Wotherspoon_Resume.pdf",
  headline:
    "Data engineer building reliable pipelines and backend systems.",
  introduction:
    "I completed a 12-month Data Engineering co-op at Samsung R&D Canada, where I shipped production Scala/Spark pipelines, Airflow workflows and internal data tooling. I'm exploring 2027 software engineering, data engineering and backend/platform opportunities, including new-graduate roles and internships.",
} as const;

export const openSourceContributions = [
  {
    project: "Apache Airflow",
    provider: "Amazon Provider",
    merged: "November 2026",
    title: "Fix AthenaSQLHook when no AWS connection ID is supplied",
    summary:
      "Fixed a crash by falling back to the Athena connection when the AWS connection ID is unset or empty. Added regression tests to verify that both cases preserve the schema, region and workgroup.",
    tech: ["Python", "Apache Airflow", "Amazon Athena", "pytest"],
    href: "https://github.com/apache/airflow/pull/76397",
    hrefText: "View PR #76397",
  },
] as const;

export const currentSnapshot: CurrentFocusItem[] = [
  {
    title: "Samsung R&D Canada",
    summary: "12-month data engineering co-op supporting the Samsung Health data platform.",
    topics: "GDPR analytics • DynamoDB • Tableau",
  },
  {
    title: "Production data systems",
    summary: "Designed Spark jobs to safely rerun failed partitions and backfill historical data.",
    topics: "Scala • Apache Spark • Airflow • Iceberg",
  },
  {
    title: "Current work",
    summary: "Delivering a $10,000 client engagement through Alderwood Software.",
  },
  {
    title: "Availability",
    summary: "2027 opportunities • Metro Vancouver or remote within Canada",
  },
];

export const experiences: Experience[] = [
  {
    title: "Data Engineer Co-op",
    org: "Samsung R&D Canada",
    period: "January 2025 – December 2025",
    location: "Vancouver, BC",
    points: [
      "Implemented and tested production Scala/Spark transformations for a daily pipeline supporting one of Samsung Health’s largest conformed datasets.",
      "Owned a GDPR analytics initiative from design through deployment, building two reporting tables, two Spark pipelines and two Airflow DAGs integrating DynamoDB and lakehouse data.",
      "Built production Airflow DAGs, supported backfills and designed Spark jobs for safe reruns of failed and historical partitions.",
      "Created a reusable synthetic-data generator pattern and automated it across 133+ lakehouse tables for local Spark development and transformation testing.",
      "Built Tableau dashboards and presented the system’s design, results and operational limitations to the engineering team and senior engineers.",
    ],
  },
  {
    title: "Founder & Software Consultant",
    org: "Alderwood Software",
    period: "June 2026 – Present",
    location: "British Columbia, Canada",
    points: [
      "Secured and manage a $10,000 website redesign and implementation engagement, owning delivery from requirements discovery through launch.",
      "Led discovery with the client’s owners, partners and employees and delivered the first-round design package for a Next.js website with technical SEO and Microsoft 365-integrated workflows.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "mealpository",
    title: "Mealpository",
    category: "Collaborative recipe and meal-planning platform",
    description:
      "A live meal-planning platform for organizing recipes, planning weekly meals and generating grocery lists. Its digitization pipeline combines Google Cloud Vision OCR with LLM-based extraction to turn recipe photos into structured application data.",
    href: "https://mealpository.com",
    tech: ["Angular", "Django", "PostgreSQL", "Docker", "Google Cloud Vision"],
    meta: "2024–present • live product • approximately 30 registered users",
    hrefText: "Visit site",
    imgSrc: "/projects/mealpository.png",
    imgAlt: "Mealpository product screenshot showing the recipes page with 4 favourites recipes in the library and filters and navigation visible along the left and top sides of the library."
  },
  {
    id: "havenview",
    title: "HavenView",
    category: "Self-hosted home security platform",
    description:
      "I built HavenView so my family can watch both cameras live, review motion events and rewind to a specific time. An Ubuntu server records both feeds 24/7 to a 4 TB drive and backs up the footage to an off-site NAS.",
    href: "/articles/havenview-v2",
    tech: ["FastAPI", "React", "WebRTC", "go2rtc", "FFmpeg", "PostgreSQL", "Redis", "Docker"],
    meta: "2025–present • in active use",
    hrefText: "Read the v2 writeup",
    imgSrc: "/articles/havenview-hub-ubuntu-server-architecture-v2.svg",
    imgAlt: "HavenView v2 internal architecture showing how the Ubuntu server streams live video, records both cameras and indexes footage in PostgreSQL.",
  },
];

export const principles = [
  "Design for reliability first",
  "Understand the system end to end",
  "Optimize for clarity over complexity",
] as const;

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Scala", "SQL", "Python", "C++", "TypeScript", "JavaScript"],
  },
  {
    label: "Data Engineering",
    items: ["Apache Spark", "Apache Airflow", "Apache Iceberg", "ETL", "Data Modeling", "DynamoDB", "Tableau"],
  },
  {
    label: "Backend & Storage",
    items: ["Django", "FastAPI", "PostgreSQL", "Redis", "REST APIs"],
  },
  {
    label: "Cloud & Infrastructure",
    items: ["AWS", "Terraform", "Docker", "Linux", "Git", "Nginx", "Cloudflare"],
  },
  {
    label: "Web",
    items: ["Angular", "React", "Next.js", "Tailwind CSS"],
  },
];

export const education = {
  school: "Simon Fraser University",
  degree: "Bachelor of Science in Computing Science",
  period: "September 2021 – 2027 (Expected)",
  location: "Burnaby, BC"
} as const;

export const certification = {
  title: "AWS Certified Solutions Architect – Associate",
  period: "Issued August 2025",
  verificationUrl:
    "https://www.credly.com/badges/efcfddfd-eefa-4c77-a377-11a3f09edb88/public_url",
} as const;
