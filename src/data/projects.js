// ---------------------------------------------------------------
// PROJECT DATA
// This is the ONLY file you need to edit to add, remove, or
// update a project. See the README for a full field guide.
//
// Fields:
//   title        — Project name
//   category     — Short label shown on the card ("Data Analytics", "Web Development")
//   mode         — "data" or "developer" — which mode this project shows up under first
//   featured     — true/false — featured projects appear at the top of their mode
//   description  — 1-2 sentence summary shown on the card
//   problem/solution/role/results — shown in the project detail modal
//   image        — card thumbnail, relative to /public
//   gallery      — array of screenshots for the lightbox, relative to /public
//   technologies — array of tech name strings
//   features     — array of key feature strings
//   github/demo  — links (leave "" to hide the button)
//   placeholder  — true if this is a placeholder project with no real build yet
// ---------------------------------------------------------------

export const projects = [
  // ----------------------- DATA ANALYST PROJECTS -----------------------
  {
    id: "bi-dashboard",
    title: "Business Intelligence Dashboard",
    category: "Data Analytics",
    mode: "data",
    featured: true,
    description:
      "Interactive business dashboard for analyzing key performance indicators across sales, users, and revenue.",
    problem:
      "Business stakeholders needed a fast way to read KPIs without digging through raw spreadsheets every week.",
    solution:
      "Built a Power BI dashboard with a modeled data layer, drill-down filters, and clear KPI cards so decisions could be made in minutes, not hours.",
    role: "Data modeling, DAX measures, dashboard design, and stakeholder reporting.",
    results:
      "Reduced manual reporting time and gave the team a single, always-current view of performance.",
    image: "/images/projects/bi-dashboard/thumbnail.png",
    gallery: [
      "/images/projects/bi-dashboard/dashboard.png",
      "/images/projects/bi-dashboard/analysis.png",
      "/images/projects/bi-dashboard/insights.png",
    ],
    technologies: ["Power BI", "SQL", "Excel"],
    features: ["KPI cards", "Interactive filters", "Data modeling", "Drill-down charts"],
    github: "",
    demo: "",
    placeholder: true,
  },
  {
    id: "tableau-dashboard",
    title: "Tableau Data Visualization",
    category: "Data Analytics",
    mode: "data",
    featured: true,
    description:
      "A set of Tableau dashboards for exploring trends and surfacing key findings from business data.",
    problem:
      "Static reports made it hard to explore data from more than one angle at a time.",
    solution:
      "Designed interactive Tableau dashboards with linked filters so viewers can explore the same dataset from multiple perspectives.",
    role: "Data preparation, dashboard design, and visual storytelling.",
    results: "Made data exploration self-service for non-technical stakeholders.",
    image: "/images/projects/tableau-dashboard/thumbnail.png",
    gallery: ["/images/projects/tableau-dashboard/dashboard.png"],
    technologies: ["Tableau", "Excel", "SQL"],
    features: ["Interactive charts", "Linked filters", "Data exploration", "Key findings summary"],
    github: "",
    demo: "",
    placeholder: true,
  },
  {
    id: "excel-automation",
    title: "Excel Automation System",
    category: "Data Analytics",
    mode: "data",
    featured: true,
    description:
      "An automated reporting workflow that replaced hours of manual Excel work with a repeatable Power Query + VBA pipeline.",
    problem:
      "A recurring report required manual copy-pasting, formatting, and formula entry every reporting cycle.",
    solution:
      "Automated the workflow with Power Query for data transformation and VBA for report generation and formatting.",
    role: "Workflow design, Power Query transformations, and VBA scripting.",
    results: "Cut report preparation time significantly and reduced manual errors.",
    image: "/images/projects/excel-automation/thumbnail.png",
    gallery: [
      "/images/projects/excel-automation/before.png",
      "/images/projects/excel-automation/after.png",
    ],
    technologies: ["Excel", "Power Query", "VBA"],
    features: ["Before/after workflow", "Automated reports", "Data transformation", "VBA automation"],
    github: "",
    demo: "",
    placeholder: true,
  },
  {
    id: "python-analysis",
    title: "Python Data Analysis",
    category: "Data Analytics",
    mode: "data",
    featured: false,
    description:
      "Exploratory data analysis project covering cleaning, transformation, and visualization of a business dataset.",
    problem: "Raw data needed to be cleaned and explored before it could support any decisions.",
    solution:
      "Used Python and Pandas to clean and transform the dataset, then visualized trends with Matplotlib to surface insights.",
    role: "Data cleaning, exploratory analysis, and visualization.",
    results: "Delivered a clear set of insights and visual summaries from a previously unstructured dataset.",
    image: "/images/projects/python-analysis/thumbnail.png",
    gallery: [
      "/images/projects/python-analysis/eda.png",
      "/images/projects/python-analysis/viz.png",
    ],
    technologies: ["Python", "Pandas", "Matplotlib", "SQL"],
    features: ["Data cleaning", "Exploratory data analysis", "Data transformation", "Visualizations"],
    github: "",
    demo: "",
    placeholder: true,
  },
  {
    id: "streamlit-data",
    title: "Streamlit Data Application",
    category: "Data Analytics",
    mode: "data",
    featured: false,
    description:
      "An interactive Streamlit app for uploading, processing, and visualizing data without writing code.",
    problem: "Non-technical users needed a way to process their own data without touching Python.",
    solution:
      "Built a Streamlit application that accepts a file upload, runs it through a Pandas processing pipeline, and returns automated visual results.",
    role: "Full application build — data pipeline and interactive UI.",
    results: "Let users self-serve analysis that previously required a manual request.",
    image: "/images/projects/streamlit-data/thumbnail.png",
    gallery: ["/images/projects/streamlit-data/app.png"],
    technologies: ["Python", "Pandas", "Streamlit"],
    features: ["Interactive application", "Data upload", "Processing", "Automated results"],
    github: "",
    demo: "",
    placeholder: true,
  },

  // ----------------------- WEB DEVELOPER PROJECTS -----------------------
  {
    id: "church-website",
    title: "Holy Trinity Christian Community Church Website",
    category: "Web Development",
    mode: "developer",
    featured: true,
    description:
      "A responsive church website with event scheduling, ministry registration, and appointment booking.",
    problem:
      "The church needed an online presence where members could view events and register for ministries without manual coordination.",
    solution:
      "Built a responsive website with database-backed event scheduling, ministry registration, and appointment booking, designed around a simple, user-friendly interface.",
    role: "End-to-end build — UI, scheduling logic, and database integration.",
    results: "Gave the church a self-service way to manage events and registrations online.",
    image: "/images/projects/church-website/thumbnail.png",
    gallery: [
      "/images/projects/church-website/home.png",
      "/images/projects/church-website/features.png",
    ],
    technologies: ["React", "Node.js", "PostgreSQL"],
    features: [
      "Event scheduling",
      "Ministry registration",
      "Appointment scheduling",
      "Responsive UI",
      "Database integration",
    ],
    github: "",
    demo: "",
    placeholder: false,
  },
  {
    id: "fullstack-app",
    title: "Full-Stack Web Application",
    category: "Web Development",
    mode: "developer",
    featured: true,
    description:
      "A full-stack web application built with React, Node.js, and PostgreSQL, demonstrating authentication, CRUD, and a REST API.",
    problem:
      "Placeholder project scaffolded to demonstrate a complete modern web stack end-to-end.",
    solution:
      "React frontend, an Express REST API, and a PostgreSQL database, with user authentication and full CRUD operations on a responsive dashboard.",
    role: "Full-stack build — frontend, backend, and database design.",
    results: "Demonstrates a production-style full-stack architecture ready to be adapted to a real use case.",
    image: "/images/projects/fullstack-app/thumbnail.png",
    gallery: [
      "/images/projects/fullstack-app/home.png",
      "/images/projects/fullstack-app/dashboard.png",
      "/images/projects/fullstack-app/mobile.png",
    ],
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL"],
    features: ["User authentication", "CRUD operations", "REST API", "Database management", "Responsive dashboard"],
    github: "",
    demo: "",
    placeholder: true,
  },
  {
    id: "streamlit-automation",
    title: "Streamlit Automation Application",
    category: "Web Development",
    mode: "developer",
    featured: false,
    description:
      "A Python and Streamlit application that automates a repetitive business workflow through an interactive interface.",
    problem: "A manual business workflow was slow and error-prone to repeat by hand.",
    solution:
      "Built an interactive Streamlit interface backed by a Pandas processing pipeline to automate the workflow end-to-end.",
    role: "Application design and automation logic.",
    results: "Streamlined a manual process into a few clicks.",
    image: "/images/projects/streamlit-automation/thumbnail.png",
    gallery: ["/images/projects/streamlit-automation/app.png"],
    technologies: ["Python", "Streamlit", "Pandas"],
    features: ["Data processing", "Automation", "Interactive interface", "Business workflow improvement"],
    github: "",
    demo: "",
    placeholder: true,
  },
  {
    id: "portfolio-site",
    title: "Personal Portfolio",
    category: "Web Development",
    mode: "developer",
    featured: false,
    description:
      "This portfolio itself — a dual-mode, responsive site built with React, Vite, and Tailwind CSS.",
    problem: "Needed a single site that could speak to both data and development audiences.",
    solution:
      "Built a mode-aware React application where content, skills, and projects adapt instantly without a page reload.",
    role: "Full design and build.",
    results: "A maintainable portfolio that updates from one data file and a folder of screenshots.",
    image: "/images/projects/portfolio-site/thumbnail.png",
    gallery: ["/images/projects/portfolio-site/home.png"],
    technologies: ["React", "JavaScript", "CSS", "Vite"],
    features: ["Dual-mode toggle", "Dark/light theme", "Responsive layout", "Project lightbox"],
    github: "",
    demo: "",
    placeholder: false,
  },
];

export const getProjectsByMode = (mode) =>
  projects
    .filter((p) => p.mode === mode)
    .sort((a, b) => (b.featured === a.featured ? 0 : b.featured ? 1 : -1));
