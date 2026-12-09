import { ArrowUpRight, Code2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PROJECTS_LIST, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type ProjectFilter = 'All' | ProjectItem['category'];

const PROJECT_FILTERS: { label: string; value: ProjectFilter }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'Web Development', value: 'Web Development' },
  { label: 'Computer Vision', value: 'Computer Vision' },
];

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === 'All'
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((project) => project.category === filter);

  return (
    <section id="projects" className="border-b border-[#D6E3F2] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#1D5FD6]">Projects</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance">
              Selected academic and personal builds.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#D6E3F2] bg-[#F5F9FF] p-1"
          >
            {PROJECT_FILTERS.map((option) => {
              const isSelected = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(option.value)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#375170] hover:bg-white hover:text-[#0B1F3A]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const hasFailed = failedImages[project.id];
            return (
              <motion.article
                key={`${filter}-${project.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#D6E3F2] bg-white transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#9CC0EB]"
              >
                {/* 4:3 Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#D6E3F2] bg-[#EAF2FC]">
                  {!hasFailed ? (
                    <img
                      src={project.imagePath}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-[#1D5FD6] p-6 text-center text-white">
                      <Code2 className="h-8 w-8 text-[#93C5FD]" aria-hidden="true" />
                      <p className="mt-3 font-display text-base font-semibold">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#526D8E]">
                      <span className="text-[#1D5FD6]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.technologies.join(' · ')}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-[#0B1F3A]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#3D5675]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#EBF2FA] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] w-full items-center justify-between rounded-lg bg-[#F5F9FF] px-4 py-2 text-xs font-semibold text-[#0B1F3A] transition-colors duration-150 hover:bg-[#0B1F3A] hover:text-white cursor-pointer"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
