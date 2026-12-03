import { FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer({ onOpenResume }) {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 py-10 bg-zinc-50/70 dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400">
        <p>
          {/* &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; Tailwind CSS. */}
          &copy; {new Date().getFullYear()} {PROFILE.name}.
        </p>

        <div className="flex items-center gap-5">
          <a href="#about" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Projects
          </a>
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-cyan-400 font-medium hover:underline cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            Resume
          </button>
        </div>
      </div>
    </footer>
  );
}
