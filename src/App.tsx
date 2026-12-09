/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import AboutEducation from './components/AboutEducation';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import {
  PlaceholderInfoModal,
  ProjectModal,
  ResumePreviewModal,
} from './components/PortfolioModals';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import { type ContactChannel, type ProjectItem } from './data/portfolioData';
import { downloadResumePdf } from './utils/generateResumePdf';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showResumePreview, setShowResumePreview] = useState(false);
  const [placeholderInfo, setPlaceholderInfo] = useState<{
    title: string;
    note: string;
  } | null>(null);
  const [downloadToast, setDownloadToast] = useState(false);

  useEffect(() => {
    if (!downloadToast) return;
    const timer = setTimeout(() => setDownloadToast(false), 3200);
    return () => clearTimeout(timer);
  }, [downloadToast]);

  const handleDownloadResume = () => {
    const ok = downloadResumePdf();
    if (ok) {
      setDownloadToast(true);
    }
  };

  const handleSelectChannel = (channel: ContactChannel) => {
    setPlaceholderInfo({
      title: `${channel.label} Contact Link`,
      note: channel.placeholderNote,
    });
  };

  const handleJumpToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A]">
      <Navbar onDownloadResume={handleDownloadResume} />

      <main>
        <Hero
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setShowResumePreview(true)}
        />
        <AboutEducation
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setShowResumePreview(true)}
          onInspectCredential={(title, note) => setPlaceholderInfo({ title, note })}
        />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ContactSection onSelectChannel={handleSelectChannel} />
      </main>

      <Footer
        onSelectChannel={handleSelectChannel}
        onDownloadResume={handleDownloadResume}
      />

      {/* Modals */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {showResumePreview && (
        <ResumePreviewModal
          onClose={() => setShowResumePreview(false)}
          onDownloadResume={handleDownloadResume}
        />
      )}

      {placeholderInfo && (
        <PlaceholderInfoModal
          title={placeholderInfo.title}
          note={placeholderInfo.note}
          onClose={() => setPlaceholderInfo(null)}
          onJumpToContact={handleJumpToContact}
        />
      )}

      {/* Subtle Download Confirmation Toast */}
      {downloadToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#2D558B] bg-[#0B1F3A] px-4 py-3 text-xs font-semibold text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-[#7DB8FF]" aria-hidden="true" />
          <span>Downloaded Kavyashree_N_Resume.pdf</span>
        </div>
      )}
    </div>
  );
}
