import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILLS_LIST, type SkillItem } from '../data/portfolioData';

type SkillFilter = 'All' | SkillItem['category'];

const FILTER_OPTIONS: { label: string; value: SkillFilter }[] = [
  { label: 'All Skills', value: 'All' },
  { label: 'Programming', value: 'Programming' },
  { label: 'Web', value: 'Web' },
  { label: 'Database & Tools', value: 'Database & Tools' },
];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');

  const visibleSkills =
    activeFilter === 'All'
      ? SKILLS_LIST
      : SKILLS_LIST.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="border-b border-[#D6E3F2] bg-[#F5F9FF] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#1D5FD6]">Technical Skills</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance">
              Core languages, web stack, and engineering tools.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#D6E3F2] bg-white p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.value)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#375170] hover:bg-[#EAF2FC] hover:text-[#0B1F3A]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill, idx) => (
            <motion.article
              key={`${activeFilter}-${skill.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.025, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-xl border border-[#D6E3F2] bg-white p-5 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#9CC0EB]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#526D8E]">
                  <span className="font-mono tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{skill.category}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B1F3A]">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D5675]">
                  {skill.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
