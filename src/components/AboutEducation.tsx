import { Award, Download, ExternalLink, FileText, GraduationCap, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  PORTFOLIO_PROFILE,
} from '../data/portfolioData';

interface AboutEducationProps {
  onDownloadResume: () => void;
  onPreviewResume: () => void;
  onInspectCredential: (title: string, note: string) => void;
}

export default function AboutEducation({
  onDownloadResume,
  onPreviewResume,
  onInspectCredential,
}: AboutEducationProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <>
      {/* About Me with Professional Profile Photo */}
      <section id="about" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Profile Photo Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
            >
              <div className="overflow-hidden rounded-2xl border border-[#D6E3F2] bg-[#F5F9FF] p-3">
                <div className="aspect-square overflow-hidden rounded-lg bg-[#EAF2FC]">
                  {!portraitFailed ? (
                    <img
                      src={PORTFOLIO_PROFILE.profileImagePath}
                      alt={PORTFOLIO_PROFILE.profileImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-[#1D5FD6] p-8 text-center text-white">
                      <User className="h-12 w-12 text-[#93C5FD]" aria-hidden="true" />
                      <p className="mt-4 font-display text-lg font-semibold">
                        {PORTFOLIO_PROFILE.name}
                      </p>
                      <p className="mt-1 text-sm text-[#CBE0FA]">
                        {PORTFOLIO_PROFILE.role}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 py-1 text-xs">
                  <span className="font-semibold text-[#0B1F3A]">
                    {PORTFOLIO_PROFILE.name}
                  </span>
                  <span className="text-[#526D8E]">
                    REVA University · CSE
                  </span>
                </div>
              </div>
            </motion.div>

            {/* About Me Narrative Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-sm font-semibold text-[#1D5FD6]">About Me</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                Passionate about software development and core computing.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#3D5675]">
                {PORTFOLIO_PROFILE.aboutSummary}
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#3D5675]">
                {PORTFOLIO_PROFILE.aboutDetail}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#D6E3F2] pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#526D8E]">Primary Focus</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">
                    Software & Web Development
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#526D8E]">Academic Track</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">
                    Computer Science Engineering
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="border-t border-[#D6E3F2] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 border-b border-[#D6E3F2] pb-5">
            <div>
              <p className="text-sm font-semibold text-[#1D5FD6]">Education</p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Academic Background
              </h2>
            </div>
            <GraduationCap className="h-7 w-7 shrink-0 text-[#1D5FD6]" aria-hidden="true" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION_LIST.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-xl border border-[#D6E3F2] bg-[#F5F9FF]/60 p-6 transition-colors duration-150 hover:border-[#9CC0EB] hover:bg-[#F5F9FF] sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#1D5FD6] tabular-nums">
                      {String(index + 1).padStart(2, '0')}. {edu.status}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#526D8E] tabular-nums">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-[#0B1F3A]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#1B3E6E]">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#3D5675]">
                    {edu.focus}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Resume Spotlight */}
      <section id="certifications" className="bg-[#0B1F3A] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Certification Card */}
            <div className="flex flex-col justify-between rounded-xl border border-[#234572] bg-[#102A4C] p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold text-[#7DB8FF]">Certifications</p>
                  <Award className="h-5 w-5 text-[#7DB8FF]" aria-hidden="true" />
                </div>

                {CERTIFICATIONS_LIST.map((cert) => (
                  <div key={cert.id} className="mt-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A9C7EA]">
                      <span>{cert.issuer}</span>
                      <span aria-hidden="true">·</span>
                      <span>Verified Coursework Track</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                      {cert.issuer} {cert.title}
                    </h3>
                    <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#D0E2F7]">
                      {cert.summary}
                    </p>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() =>
                          onInspectCredential(
                            `${cert.issuer} ${cert.title}`,
                            'Credential URL / certificate verification ID placeholder. Add your Infosys Springboard or certificate verification link here when sharing.'
                          )
                        }
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#34619B] bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-[#CBE0FA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#7DB8FF] hover:text-white cursor-pointer"
                      >
                        <span>Credential Details</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume Download Panel */}
            <div
              id="resume"
              className="flex flex-col justify-between rounded-xl border border-[#2D558B] bg-[#163864] p-6 sm:p-8 lg:col-span-5"
            >
              <div>
                <p className="text-sm font-semibold text-[#7DB8FF]">Resume</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                  Curriculum Vitae
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#D0E2F7]">
                  Download a structured PDF summary of Kavyashree N’s education, technical skills, projects, and Infosys Cloud Computing certification.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#2B72EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#498BF5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF Resume</span>
                </button>
                <button
                  type="button"
                  onClick={onPreviewResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#4372AE] bg-transparent px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D487F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
