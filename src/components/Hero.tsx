import { ArrowRight, Download, FileText, Laptop } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface HeroProps {
  onDownloadResume: () => void;
  onPreviewResume: () => void;
}

const HERO_SUMMARY_STRIP = [
  {
    label: 'B.Tech in CSE',
    value: 'REVA University',
  },
  {
    label: 'Diploma in CSE',
    value: 'R L Jalappa Polytechnic (2023–2026)',
  },
  {
    label: 'Certification',
    value: 'Infosys Cloud Computing',
  },
  {
    label: 'Core Technologies',
    value: 'C, Python, HTML, CSS, JS, DBMS',
  },
];

export default function Hero({ onDownloadResume, onPreviewResume }: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="border-b border-[#D6E3F2] bg-gradient-to-b from-[#F5F9FF] to-white">
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-14 lg:px-8 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Introduction & Career Objective */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#1D5FD6]">
                {PORTFOLIO_PROFILE.role}
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#0B1F3A] text-balance">
                {PORTFOLIO_PROFILE.name}
              </h1>

              <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-[#1B3E6E] sm:text-xl">
                {PORTFOLIO_PROFILE.headline}
              </p>

              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#3D5675]">
                {PORTFOLIO_PROFILE.introduction}
              </p>

              <div className="mt-6 border-t border-[#D6E3F2] pt-5 max-w-[65ch]">
                <p className="text-xs font-semibold tracking-wide text-[#1D5FD6]">
                  Career Objective
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#3D5675]">
                  {PORTFOLIO_PROFILE.careerObjective}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D5FD6] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5FD6] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#BDD2EA] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#1D5FD6] hover:bg-[#EAF2FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5FD6]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onPreviewResume}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#375170] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1D5FD6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5FD6] cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Preview Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Full-height Visual Frame */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#D6E3F2] bg-[#EAF2FC] lg:min-h-[380px]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/hero_cs_workspace_1796796273987.jpg"
                  alt="Software engineering workspace with laptop showing clean code and interface design"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#122D52] to-[#1D5FD6] p-8 text-center text-white">
                  <Laptop className="h-10 w-10 text-[#93C5FD]" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold">Kavyashree N</p>
                  <p className="mt-1 text-sm text-[#CBE0FA]">
                    Computer Science Engineering
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Academic & Skill Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#D6E3F2] bg-[#D6E3F2] sm:grid-cols-2 lg:grid-cols-4">
          {HERO_SUMMARY_STRIP.map((item) => (
            <div key={item.label} className="bg-white px-5 py-4">
              <p className="text-xs font-medium text-[#526D8E]">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-[#0B1F3A] tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
