import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_CHANNELS, type ContactChannel } from '../data/portfolioData';

interface FooterProps {
  onSelectChannel: (channel: ContactChannel) => void;
  onDownloadResume: () => void;
}

export default function Footer({ onSelectChannel, onDownloadResume }: FooterProps) {
  const renderIcon = (id: ContactChannel['id']) => {
    switch (id) {
      case 'email':
        return <Mail className="h-4 w-4" aria-hidden="true" />;
      case 'github':
        return <Github className="h-4 w-4" aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    }
  };

  return (
    <footer className="bg-[#061326] py-10 text-[#A9C7EA]">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#163055] pb-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              Kavyashree N
            </a>
            <p className="mt-1 text-xs text-[#8EBCEB]">
              Computer Science Engineering Student
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
            <a href="#home" className="hover:text-white transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#education" className="hover:text-white transition-colors">
              Education
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <button
              type="button"
              onClick={onDownloadResume}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Resume PDF
            </button>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {CONTACT_CHANNELS.map((channel) => (
              <button
                key={channel.id}
                type="button"
                aria-label={`${channel.label} (Placeholder)`}
                onClick={() => onSelectChannel(channel)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E3F6B] bg-[#0B1F3A] text-[#A9C7EA] transition-colors hover:border-[#60A5FA] hover:text-white cursor-pointer"
              >
                {renderIcon(channel.id)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#7B9BC2] sm:flex-row sm:items-center">
          <p>© 2026 Kavyashree N. All rights reserved.</p>
          <p>Portfolio built with React, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
