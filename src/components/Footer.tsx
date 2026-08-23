import React from 'react';
import { ArrowUp, Mail, X as XIcon } from 'lucide-react';
import { Github, Linkedin } from './icons/BrandIcons';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const { profile } = portfolioData;
  const currentYear = new Date().getFullYear();

  const handleBackToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="w-full border-t border-white/5 bg-[#08070b]/60 backdrop-blur-md py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Monogram / Copyright */}
        <div className="text-center md:text-left space-y-1.5">
          <p className="text-sm font-semibold text-white">
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            Handcrafted with passion in React & Tailwind CSS.
          </p>
        </div>

        {/* Center: Social Shortcuts */}
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/20 hover:scale-105 active:scale-95 transition-all duration-200"
            aria-label="GitHub Profile"
          >
            <Github className="w-4.5 h-4.5" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/20 hover:scale-105 active:scale-95 transition-all duration-200"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4.5 h-4.5" />
          </a>
          {profile.twitter && (
            <a
              href={profile.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/20 hover:scale-105 active:scale-95 transition-all duration-200"
              aria-label="Twitter Profile"
            >
              <XIcon className="w-4.5 h-4.5" />
            </a>
          )}
          <a
            href={`mailto:${profile.email}`}
            className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/20 hover:scale-105 active:scale-95 transition-all duration-200"
            aria-label="Send Email"
          >
            <Mail className="w-4.5 h-4.5" />
          </a>
        </div>

        {/* Back to Top */}
        <div>
          <button
            onClick={handleBackToTop}
            className="group p-3 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/30 hover:bg-primary-500/5 flex items-center justify-center cursor-pointer transition-all duration-300 shadow-md active:scale-90"
            title="Back to Top"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </footer>
  );
};
