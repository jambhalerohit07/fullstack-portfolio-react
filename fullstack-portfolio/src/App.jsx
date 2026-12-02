import { useEffect, useState } from 'react';
import { INITIAL_SKILLS } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ProjectModal from './components/ProjectModal';
import ExperienceSection from './components/ExperienceSection';
import ResumeModal from './components/ResumeModal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const SKILLS_STORAGE_KEY = 'portfolio_custom_skills_v1';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const [skills, setSkills] = useState(() => {
    try {
      const saved = localStorage.getItem(SKILLS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_SKILLS;
    } catch {
      return INITIAL_SKILLS;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(skills));
    } catch {
      // Ignore storage quota errors
    }
  }, [skills]);

  const handleAddSkill = (newSkill) => {
    setSkills((prev) => [...prev, newSkill]);
  };

  const handleRemoveSkill = (id) => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} skillsCount={skills.length} />
        <AboutSection />
        <SkillsSection
          skills={skills}
          onAddSkill={handleAddSkill}
          onRemoveSkill={handleRemoveSkill}
        />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer onOpenResume={() => setResumeOpen(true)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        skills={skills}
      />
    </div>
  );
}
