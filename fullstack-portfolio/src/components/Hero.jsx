import { useState } from 'react';
import { ArrowRight, Download, Mail, Sparkles, CircleCheck } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

export default function Hero({ onOpenResume, skillsCount }) {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-20 sm:pt-10 sm:pb-10">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[22rem] rounded-full bg-gradient-to-r from-indigo-500/20 via-cyan-500/15 to-purple-500/20 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {PROFILE.availability}
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-zinc-700 dark:text-zinc-200">
              {PROFILE.role} &bull; {PROFILE.experience} Experience
            </p>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              {PROFILE.headline} Specializing in{' '}
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                React, Next.js, Node.js, MySQL, and MongoDB
              </span>
              .
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:opacity-90 transition-all shadow-lg shadow-zinc-900/10 dark:shadow-white/10"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-lg shadow-indigo-500/25 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors"
            >
              Get in Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-2 text-zinc-500 dark:text-zinc-400">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-sm hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" /> Email
            </a>
          </div>
        </div>

        {/* Right Interactive Code Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 shadow-2xl shadow-indigo-500/10 overflow-hidden backdrop-blur-md">
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-1 bg-zinc-200/70 dark:bg-zinc-800/80 p-1 rounded-lg text-xs font-mono">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    activeTab === 'profile'
                      ? 'bg-white dark:bg-zinc-900 text-indigo-600 dark:text-cyan-400 font-semibold shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  profile.js
                </button>
                <button
                  onClick={() => setActiveTab('status')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    activeTab === 'status'
                      ? 'bg-white dark:bg-zinc-900 text-indigo-600 dark:text-cyan-400 font-semibold shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  status.sh
                </button>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed">
              {activeTab === 'profile' ? (
                <pre className="text-zinc-800 dark:text-zinc-200 overflow-x-auto">
{`const developer = {
  name: "${PROFILE.name}",
  role: "${PROFILE.role}",
  experience: "${PROFILE.experience}",
  stack: {
    frontend: ["React", "Next.js", "Tailwind"],
    backend:  ["Node.js", "Express", "REST"],
    database: ["MySQL", "MongoDB"]
  },
  skillsLoaded: ${skillsCount},
  cleanCode: true
};`}
                </pre>
              ) : (
                <div className="space-y-3 text-zinc-700 dark:text-zinc-300">
                  <p className="text-emerald-600 dark:text-emerald-400">$ npx verify-developer --ready</p>
                  <div className="space-y-2 pl-2 border-l-2 border-indigo-500/40">
                    <div className="flex items-center gap-2">
                      <CircleCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Frontend: React &amp; Next.js SSR/CSR</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CircleCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Backend: Scalable Node.js APIs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CircleCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Databases: MySQL + MongoDB</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-500 shrink-0" />
                      <span>Status: Ready for new opportunities</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
