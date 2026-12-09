import { Download, ExternalLink, Info, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  PORTFOLIO_PROFILE,
  PROJECTS_LIST,
  SKILLS_LIST,
  type ProjectItem,
} from '../data/portfolioData';

interface BaseModalProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

function ModalShell({ title, subtitle, onClose, children }: BaseModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061326]/70 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D6E3F2] bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D6E3F2] pb-4">
          <div>
            {subtitle && (
              <p className="text-xs font-semibold text-[#1D5FD6]">{subtitle}</p>
            )}
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6E3F2] text-[#0B1F3A] transition-colors hover:bg-[#F5F9FF] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  return (
    <ModalShell
      title={project.title}
      subtitle={`${project.category} · ${project.technologies.join(' · ')}`}
      onClose={onClose}
    >
      <div className="overflow-hidden rounded-xl border border-[#D6E3F2] bg-[#EAF2FC]">
        <img
          src={project.imagePath}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      <p className="mt-5 text-[15px] leading-relaxed text-[#3D5675]">
        {project.overview}
      </p>

      <div className="mt-5">
        <h4 className="font-display text-sm font-bold text-[#0B1F3A]">
          Project Scope & Highlights
        </h4>
        <ul className="mt-2.5 space-y-2 text-sm text-[#3D5675]">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D5FD6]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-xl border border-[#D6E3F2] bg-[#F5F9FF] p-4 text-xs leading-relaxed text-[#375170]">
        <p className="flex items-center gap-1.5 font-semibold text-[#0B1F3A]">
          <ExternalLink className="h-3.5 w-3.5 text-[#1D5FD6]" aria-hidden="true" />
          <span>Project Links (Placeholders)</span>
        </p>
        <p className="mt-1.5">{project.repoPlaceholder}</p>
        <p className="mt-1">{project.demoPlaceholder}</p>
      </div>
    </ModalShell>
  );
}

export function ResumePreviewModal({
  onClose,
  onDownloadResume,
}: {
  onClose: () => void;
  onDownloadResume: () => void;
}) {
  return (
    <ModalShell
      title={PORTFOLIO_PROFILE.name}
      subtitle="Resume Preview"
      onClose={onClose}
    >
      <div className="space-y-5 text-sm text-[#3D5675]">
        <div className="border-b border-[#D6E3F2] pb-4">
          <p className="font-semibold text-[#1D5FD6]">{PORTFOLIO_PROFILE.role}</p>
          <p className="mt-1 text-xs text-[#526D8E]">
            Email: [Email Placeholder] · GitHub: [GitHub Placeholder] · LinkedIn: [LinkedIn Placeholder]
          </p>
        </div>

        <div>
          <h4 className="font-display text-xs font-bold tracking-wide text-[#0B1F3A]">
            CAREER OBJECTIVE
          </h4>
          <p className="mt-1.5 leading-relaxed">{PORTFOLIO_PROFILE.careerObjective}</p>
        </div>

        <div>
          <h4 className="font-display text-xs font-bold tracking-wide text-[#0B1F3A]">
            EDUCATION
          </h4>
          <div className="mt-2 space-y-2.5">
            {EDUCATION_LIST.map((edu) => (
              <div key={edu.id}>
                <p className="font-semibold text-[#0B1F3A]">
                  {edu.degree} — {edu.institution} ({edu.period})
                </p>
                <p className="text-xs leading-relaxed text-[#526D8E]">{edu.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-xs font-bold tracking-wide text-[#0B1F3A]">
            TECHNICAL SKILLS
          </h4>
          <p className="mt-1.5 leading-relaxed">
            {SKILLS_LIST.map((s) => s.name).join(' · ')}
          </p>
        </div>

        <div>
          <h4 className="font-display text-xs font-bold tracking-wide text-[#0B1F3A]">
            PROJECTS
          </h4>
          <ul className="mt-2 space-y-2">
            {PROJECTS_LIST.map((p) => (
              <li key={p.id}>
                <span className="font-semibold text-[#0B1F3A]">{p.title}</span> — {p.summary}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xs font-bold tracking-wide text-[#0B1F3A]">
            CERTIFICATIONS
          </h4>
          {CERTIFICATIONS_LIST.map((c) => (
            <p key={c.id} className="mt-1.5">
              <span className="font-semibold text-[#0B1F3A]">
                {c.issuer} {c.title}
              </span>{' '}
              — {c.summary}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-7 flex justify-end gap-3 border-t border-[#D6E3F2] pt-5">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] rounded-lg border border-[#D6E3F2] px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-[#F5F9FF] cursor-pointer"
        >
          Close
        </button>
        <button
          type="button"
          onClick={onDownloadResume}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1D5FD6] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B1F3A] cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download PDF</span>
        </button>
      </div>
    </ModalShell>
  );
}

export function PlaceholderInfoModal({
  title,
  note,
  onClose,
  onJumpToContact,
}: {
  title: string;
  note: string;
  onClose: () => void;
  onJumpToContact: () => void;
}) {
  return (
    <ModalShell title={title} subtitle="Placeholder Information" onClose={onClose}>
      <div className="flex items-start gap-3 rounded-xl border border-[#D6E3F2] bg-[#F5F9FF] p-4 text-sm leading-relaxed text-[#375170]">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5FD6]" aria-hidden="true" />
        <p>{note}</p>
      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] rounded-lg border border-[#D6E3F2] px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-[#F5F9FF] cursor-pointer"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            onJumpToContact();
          }}
          className="min-h-[40px] rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D5FD6] cursor-pointer"
        >
          Go to Contact Form
        </button>
      </div>
    </ModalShell>
  );
}
