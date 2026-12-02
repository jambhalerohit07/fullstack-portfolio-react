import { useState } from 'react';
import { Plus, X, Trash } from 'lucide-react';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

export default function SkillsSection({ skills, onAddSkill, onRemoveSkill }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Frontend');
  const [level, setLevel] = useState(85);

  const filtered =
    selectedCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddSkill({
      id: `${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
      name: name.trim(),
      category,
      level: Number(level),
      custom: true,
    });
    setName('');
    setLevel(85);
    setShowAddForm(false);
  };

  return (
    <section id="skills" className="py-10 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-cyan-400 font-semibold">
              02. Technical Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight">
              Skills &amp; Technologies
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
              Core full-stack tools I use daily — click &ldquo;+ Add Skill&rdquo; anytime to expand your stack.
            </p>
          </div>

          <button
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-500/25 transition-all cursor-pointer"
          >
            {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showAddForm ? 'Cancel' : 'Add Skill'}
          </button>
        </div>

        {/* Add Skill Form */}
        {showAddForm && (
          <form
            onSubmit={handleSubmit}
            className="p-5 rounded-2xl border border-indigo-500/30 bg-indigo-500/5 grid sm:grid-cols-4 gap-4 items-end"
          >
            <div className="sm:col-span-1">
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Skill Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g., TypeScript, Docker, Redis"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Proficiency ({level}%)
              </label>
              <input
                type="range"
                min="40"
                max="100"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full accent-indigo-600"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:opacity-90 transition-opacity cursor-pointer"
            >
              Save to Stack
            </button>
          </form>
        )}

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill) => (
            <div
              key={skill.id}
              className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-indigo-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                    {skill.name}
                    {skill.core && (
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-cyan-400">
                        Core
                      </span>
                    )}
                  </h3>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">{skill.category}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300">
                    {skill.level}%
                  </span>
                  {skill.custom && (
                    <button
                      onClick={() => onRemoveSkill(skill.id)}
                      aria-label={`Remove ${skill.name}`}
                      className="text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all duration-500"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
