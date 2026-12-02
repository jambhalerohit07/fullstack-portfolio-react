import { CodeXml, Database, Layers, Zap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const HIGHLIGHTS = [
  {
    icon: CodeXml,
    title: 'Modern Frontend',
    desc: 'Component-driven UIs with React, Next.js, and Tailwind CSS focused on speed and accessibility.',
  },
  {
    icon: Zap,
    title: 'Scalable Backend',
    desc: 'Resilient Node.js & Express APIs with JWT auth, validation, caching, and clean error handling.',
  },
  {
    icon: Database,
    title: 'SQL & NoSQL Fluency',
    desc: 'Relational schema design in MySQL and flexible document modeling in MongoDB.',
  },
  {
    icon: Layers,
    title: 'End-to-End Ownership',
    desc: 'From architecture planning and API contracts to deployment and performance tuning.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-10 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-cyan-400 font-semibold">
            01. About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Engineering reliable software across the full stack.
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed">
            {PROFILE.summary}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-indigo-500/50 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
