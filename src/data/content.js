// ---------------------------------------------------------------
// Mode-specific copy. Everything a recruiter reads that changes
// between "Data Analyst" and "Web Developer" mode lives here.
// ---------------------------------------------------------------
export const portfolioContent = {
  developer: {
    key: "developer",
    label: "Developer",
    shortLabel: "Developer",
    emoji: "\uD83D\uDCBB",
    title: "Developer | AI Automation",
    headline: "Building Modern Digital Solutions",
    subheadline:
      "I'm a BSIT graduate and developer focused on building responsive web applications, APIs, automation tools, and practical software solutions.",
    heroKicker: "Software & Web Development",
    aboutParagraph:
      "I'm Ritzmar T. Cabading, a Bachelor of Science in Information Technology graduate from Cavite State University – Cavite City Campus, graduating Cum Laude in 2026. I'm interested in building modern web applications and software solutions using technologies such as React, Node.js, PostgreSQL, JavaScript, Python, and APIs. My experience in automation and data analysis also allows me to approach development with a strong focus on efficiency and practical business solutions.",
    ctaPrimary: "View Dev Projects",
    ctaSecondary: "Download Resume",
    ctaTertiary: "Contact Me",
    projectsIntro:
      "Full-stack applications and automation tools — built end-to-end, front to back.",
    projectsCategory: "Full-Stack Projects",
  },
  data: {
    key: "data",
    label: "Data Analyst",
    shortLabel: "Analyst",
    emoji: "\uD83D\uDCCA",
    title: "Data Analyst | AI Automation",
    headline: "Turning Data Into Actionable Insights",
    subheadline:
      "I'm a BSIT graduate and Cum Laude with experience in data analysis, automation, reporting, and developing practical tools that transform complex data into useful insights.",
    heroKicker: "Data Analytics · AI Automation",
    aboutParagraph:
      "I'm Ritzmar T. Cabading, a Bachelor of Science in Information Technology graduate from Cavite State University – Cavite City Campus, graduating Cum Laude in 2026. My experience combines data analysis, automation, reporting, and technology-driven business solutions. During my internship at S.P. Madrid & Associates, I worked with data processing, Excel automation, Python, reporting, process improvement, and practical automation solutions.",
    ctaPrimary: "View Data Projects",
    ctaSecondary: "Download Resume",
    ctaTertiary: "Contact Me",
    projectsIntro:
      "Full-stack applications and automation tools — built end-to-end, front to back.",
    projectsCategory: "Full-Stack Projects",
  },

};

export const personal = {
  name: "Ritzmar T. Cabading",
  initials: "RTC",
  email: "ritzmarcabading@gmail.com",
  linkedin: "https://linkedin.com/in/ritzcabading/",
  github: "https://github.com/ritzhub-dev",
  location: "Cavite City, Philippines",
  // Two separate resumes — the download button in the Hero section
  // automatically switches based on the active mode.
  resumeUrl: {
    data: "/resume/Ritzmar_Cabading_Resume_DataAnalyst.pdf",
    developer: "/resume/Ritzmar_Cabading_Resume_Developer.pdf",
  },
  // Two separate photos — one for the Hero section, one for About.
  // Point them at the same file if you want them identical.
  heroImage: "/images/profile/profile-hero.png",
  aboutImage: "/images/profile/profile-about.png",
};
