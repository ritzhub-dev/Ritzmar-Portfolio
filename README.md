# Ritzmar T. Cabading — Portfolio

A dual-mode personal portfolio (📊 **Data Analyst** / 💻 **Developer**) built with React, Vite, and Tailwind CSS. Switch modes with the pill toggle in the navbar — content, skills, and featured projects update instantly, no page reload. The mode toggle is now front-and-center in the navbar on **every screen size**, including mobile, so visitors see it immediately instead of needing to open the menu.

---

## Quick start

```bash
npm install
npm run dev       # start the local dev server
npm run build      # create a production build in /dist
npm run preview    # preview the production build locally
```

---

## How to Update My Portfolio

You should be able to make almost every common update below **without touching any React component** — just replace a file or edit `src/data/projects.js`.

### Change Profile Picture

There are two separate photo slots now — the Hero section and the About section can use different photos, or the same one:

```
public/images/profile/profile-hero.png    ← shown in the Hero section
public/images/profile/profile-about.png   ← shown in the About section
```

Replace either (or both) — keep the exact same filenames. Use a square-ish, high-resolution photo. If you'd rather use the same photo in both places, just replace both files with copies of the same image.

To change the filenames or extensions, edit `heroImage` / `aboutImage` under `personal` in `src/data/content.js`.

### Add Project Screenshots

1. Take your screenshots.
2. Create (or reuse) a folder for the project inside:
   ```
   public/images/projects/your-project-name/
   ```
3. Drop your images in there (e.g. `thumbnail.png`, `dashboard.png`, `mobile.png`).

### Add or Edit a Project

Open:

```
src/data/projects.js
```

The Projects section now shows **one unified list of projects** for every mode — not split into "data" vs "developer" sets — since every project is presented as full-stack work you built end to end. Every project is one JavaScript object in the `projects` array. Field guide:

| Field          | What it does                                                                 |
| -------------- | ----------------------------------------------------------------------------- |
| `id`           | Unique short name, no spaces (e.g. `"bi-dashboard"`)                          |
| `title`        | Project name shown on the card and detail view                                |
| `category`     | Short label, e.g. `"Full-Stack Development"`                                  |
| `featured`     | `true` to pin it near the top of the project grid                             |
| `description`  | 1–2 sentence summary shown on the card                                        |
| `problem`      | What problem the project solved (shown in the detail popup)                   |
| `solution`     | How you solved it                                                             |
| `role`         | Your role on the project                                                      |
| `results`      | The outcome / impact                                                          |
| `image`        | Path to the card thumbnail, e.g. `/images/projects/your-project/thumbnail.png`|
| `gallery`      | Array of screenshot paths for the lightbox                                    |
| `technologies` | Array of tech name strings, e.g. `["React", "Node.js"]`                       |
| `features`     | Array of key feature strings                                                  |
| `github`       | Link to the repo (leave `""` to hide the button)                              |
| `demo`         | Link to a live demo (leave `""` to hide the button)                           |
| `placeholder`  | `true` if this is a placeholder project with no real build yet                |

To add a brand-new project, copy an existing object in the array, change the values, and save — it appears automatically, no other file needs to change.

**Currently placeholder:** `Expense Tracker` and `Snap Booth` have generic descriptions and a code-mockup thumbnail — swap in your real screenshots, tech stack, and write-up, then flip `placeholder` to `false`.

### Replace Resume (two separate files — Data Analyst & Developer)

The "Download Resume" button downloads a **different PDF depending on the active mode**. Replace both files (keep the exact same filenames so the button keeps working):

```
public/resume/Ritzmar_Cabading_Resume_DataAnalyst.pdf   ← shown in 📊 Data Analyst mode
public/resume/Ritzmar_Cabading_Resume_Developer.pdf     ← shown in 💻 Developer mode
```

If you ever want to change the filenames or point to more resumes, edit the `resumeUrl` object inside `personal` in `src/data/content.js`.

### Update Contact Information

Open:

```
src/data/content.js
```

Edit the `personal` object at the bottom — name, email, LinkedIn, GitHub, location, and resume path all live there.

### Update Skills

Open:

```
src/data/skills.js
```

`dataSkills` and `developerSkills` are each an array of categories, and each category has an `items` array. Add `highlight: true` to any skill you want visually emphasized (used for React, Node.js, and PostgreSQL in Developer mode).

### Update Experience

Open:

```
src/data/experience.js
```

Each job has:
- `highlights.data` / `highlights.developer` — the resume-style achievement bullet points shown under the job description (this is where your S.P. Madrid reporting/automation work lives — edit freely).
- `emphasis.data` / `emphasis.developer` — the short tag chips shown below the bullets, depending on which mode is active.

To add a new job, copy the whole object in the `experience` array and edit the values.

### Add or Edit Certifications

Open:

```
src/data/certifications.js
```

Each certificate is one object in the `certifications` array:

| Field            | What it does                                                        |
| ---------------- | -------------------------------------------------------------------- |
| `title`          | Certificate name                                                     |
| `issuer`         | Who issued it (Coursera, Google, DataCamp, HackerRank, etc.)         |
| `date`           | When you earned it, e.g. `"2026"` or `"March 2026"`                  |
| `credentialUrl`  | Link to verify it online — leave `""` to hide the "Verify" link      |
| `image`          | Path to a screenshot/photo of the certificate — leave `""` for a plain icon card |

Drop certificate images into:

```
public/images/certifications/
```

then reference them, e.g. `image: "/images/certifications/google-data-analytics.png"`. The section is hidden automatically if you delete every entry from the array.

### Update Hero / About copy per mode

Open:

```
src/data/content.js
```

The `portfolioContent` object has a `data` key and a `developer` key — each with its own headline, subheadline, About paragraph, and button labels.

---

## Project structure

```
src/
├── components/       UI components (Navbar, Hero, Projects, etc.)
├── data/              Editable content — projects.js, skills.js, experience.js, content.js
├── hooks/             usePortfolioState.js — theme + mode state & localStorage
├── App.jsx
└── main.jsx

public/
├── images/
│   ├── profile/profile.jpg
│   ├── projects/<project-name>/*.png
│   └── certifications/*.png
├── resume/
│   ├── Ritzmar_Cabading_Resume_DataAnalyst.pdf
│   └── Ritzmar_Cabading_Resume_Developer.pdf
├── favicon.png
├── robots.txt
└── sitemap.xml
```

---

## Deployment

This is a standard static Vite build — it deploys to any static host.

**Vercel**
- Import the repo, framework preset "Vite" is auto-detected. No config needed.

**Netlify**
- Build command: `npm run build`
- Publish directory: `dist`

**GitHub Pages**
- Run `npm run build`, then publish the contents of `dist/` to your `gh-pages` branch (or use a GitHub Action such as `peaceiris/actions-gh-pages`).
- If you're deploying to a subpath (e.g. `username.github.io/repo-name`), set `base: "/repo-name/"` in `vite.config.js`.

---

## Notes

- **Dual mode & theme are independent** and both persist via `localStorage`, so a visitor's choice sticks across a reload.
- **No fake skill percentages** — skills are shown as cards with short descriptions instead.
- A few projects are marked `placeholder: true` in `projects.js` because they don't have real screenshots/write-ups yet (per the brief). Once you have the real thing, replace the images and flip `placeholder` to `false`.
- Profile picture, project thumbnails, and both résumé PDFs currently shipped are **generated placeholders** — swap them for your real files using the steps above before sending this to a recruiter.
- **Certifications** are placeholders too (`src/data/certifications.js`) — replace the titles/issuers/dates and drop real certificate images into `public/images/certifications/`.
