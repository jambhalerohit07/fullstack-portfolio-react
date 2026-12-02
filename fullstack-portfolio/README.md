# Full Stack Developer Portfolio (React + Vite + Tailwind CSS v4)

A modern, dark-mode-first developer portfolio built with **React 19**, **Vite 6**, **Tailwind CSS v4**, and **Lucide React**.

## Quick Start

1. **Unzip** this folder and open it in your terminal or VS Code.
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```
4. Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Folder Structure

```text
fullstack-portfolio/
├── public/                     # Drop your own resume.pdf here if desired
├── src/
│   ├── data/
│   │   └── portfolioData.js    # Edit this single file to update your info, projects & experience
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky header, navigation, Resume button, theme toggle
│   │   ├── Hero.jsx            # Intro section + interactive profile.ts / status terminal card
│   │   ├── AboutSection.jsx    # Bio, experience metrics & engineering focus
│   │   ├── SkillsSection.jsx   # Categorized stack + "+ Add Skill" manager (saved in localStorage)
│   │   ├── ProjectsSection.jsx # Filterable project showcase
│   │   ├── ProjectModal.jsx    # Detailed project architecture & links modal
│   │   ├── ExperienceSection.jsx # Career timeline
│   │   ├── ResumeModal.jsx     # ATS-friendly resume preview, Print/PDF, HTML export & PDF uploader
│   │   ├── ContactSection.jsx  # Contact form with toast feedback & one-click email copy
│   │   └── Footer.jsx          # Footer links & resume trigger
│   ├── App.jsx                 # Root layout & state orchestration
│   ├── index.css               # Tailwind CSS v4 + print stylesheet
│   └── main.jsx                # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Customization

- **Personal Info, Links, Projects, Experience:** Edit `src/data/portfolioData.js`.
- **Add Skills Anytime:** Either add them in `src/data/portfolioData.js` or click **+ Add Skill** directly in the UI.
- **Custom PDF Resume:** Place your PDF file at `public/resume.pdf` and update `staticResumeUrl: '/resume.pdf'` in `src/data/portfolioData.js`.
