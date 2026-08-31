// ---------------------------------------------------------------
// PROJECT DATA
// This is the ONLY file you need to edit to add, remove, or
// update a project. See the README for a full field guide.
//
// This portfolio now shows ONE unified project list (not split
// by mode) since every project below was built full-stack, solo,
// end to end — front end, back end, and deployment.
//
// Fields:
//   title        — Project name
//   category     — Short label shown on the card
//   featured     — true/false — featured projects appear at the top
//   description  — 1-2 sentence summary shown on the card
//   problem/solution/role/results — shown in the project detail modal
//   image        — card thumbnail, relative to /public
//   gallery      — array of screenshots for the lightbox, relative to /public
//   technologies — array of tech name strings
//   features     — array of key feature strings
//   github/demo  — links (leave "" to hide the button)
//   placeholder  — true if this still needs real screenshots/details filled in
// ---------------------------------------------------------------

export const projects = [
  {
    id: "church-website",
    title: "Holy Trinity Christian Community Church Website",
    category: "Full-Stack Development",
    featured: true,
    description:
      "A responsive church website with event scheduling, ministry registration, and appointment booking.",
    problem:
      "The church needed an online presence where members could view events and register for ministries without manual coordination.",
    solution:
      "Built a responsive website with event scheduling, ministry registration, and appointment booking, designed around a simple, user-friendly interface.",
    role: "Full-stack development — I built the entire project myself, front to back: UI, application logic, and deployment.",
    results: "Gave the church a self-service way to manage events and registrations online.",
    image: "/images/projects/church-website/thumbnail.png",
    gallery: [
      "/images/projects/church-website/home.png",
      "/images/projects/church-website/features.png",
    ],
    technologies: ["NativePHP", "JavaScript", "CSS"],
    features: [
      "Event scheduling",
      "Ministry registration",
      "Appointment scheduling",
      "Responsive UI",
    ],
    github: "",
    demo: "",
    placeholder: false,
  },
  {
    id: "streamlit-report-automation",
    title: "Streamlit Report Automation",
    category: "Full-Stack Development",
    featured: true,
    description:
      "A data analyst reporting application that automates recurring report generation through an interactive Streamlit interface.",
    problem:
      "Preparing recurring data analyst reports by hand was slow, repetitive, and error-prone.",
    solution:
      "Built a Streamlit application backed by a Python/Pandas processing pipeline that takes in raw data and outputs a formatted, ready-to-share report in a few clicks.",
    role: "Full-stack development — I built the entire project myself, front to back: the interface, the data pipeline, and the report generation logic.",
    results: "Turned a manual, recurring reporting task into a self-service, few-click workflow.",
    image: "/images/projects/streamlit-automation/thumbnail.png",
    gallery: ["/images/projects/streamlit-automation/app.png"],
    technologies: ["Python", "Streamlit", "Pandas"],
    features: ["Automated report generation", "Data processing pipeline", "Interactive interface"],
    github: "",
    demo: "",
    placeholder: false,
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    category: "Full-Stack Development",
    featured: false,
    description:
      "A web application for logging, categorizing, and tracking personal or business expenses.",
    problem: "Tracking day-to-day expenses by hand made it hard to see spending patterns clearly.",
    solution:
      "Built a web app to log expenses, organize them by category, and view spending at a glance.",
    role: "Full-stack development — I built the entire project myself, front to back.",
    results: "Made it easy to log and review spending in one place instead of scattered notes.",
    image: "/images/projects/expense-tracker/thumbnail.png",
    gallery: [],
    technologies: ["JavaScript", "React", "CSS"],
    features: ["Expense logging", "Category organization", "Spending overview"],
    github: "",
    demo: "",
    placeholder: false,
  },
  {
    id: "snap-booth",
    title: "Snap Booth",
    category: "Full-Stack Development",
    featured: false,
    description:
      "A browser-based photo booth application for capturing and saving instant snapshots.",
    problem: "Needed a simple, no-install way to capture and save quick photos from the browser.",
    solution:
      "Built a web app that accesses the camera directly in the browser and lets users capture and save snapshots instantly.",
    role: "Full-stack development — I built the entire project myself, front to back.",
    results: "A lightweight, ready-to-use photo capture tool with no installation required.",
    image: "/images/projects/snap-booth/thumbnail.png",
    gallery: [],
    technologies: ["JavaScript", "HTML5", "CSS"],
    features: ["Live camera capture", "Instant snapshot saving", "Browser-based, no install"],
    github: "",
    demo: "",
    placeholder: false,
  },
];
