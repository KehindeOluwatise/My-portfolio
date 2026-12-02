import React, { useCallback, useEffect, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Database,
  ExternalLink,
  Folder,
  Images,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData, type Project } from '../data/portfolioData';
import { Github } from './icons/BrandIcons';

type FilterCategory = 'all' | 'featured' | 'mobile' | 'pos' | 'web';

interface ModalState {
  project: Project;
  imageIndex: number;
}

const assetUrl = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const Projects: React.FC = () => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [modal, setModal] = useState<ModalState | null>(null);

  const categories: { label: string; value: FilterCategory }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Featured', value: 'featured' },
    { label: 'Mobile Apps', value: 'mobile' },
    { label: 'POS Systems', value: 'pos' },
    { label: 'Web Applications', value: 'web' },
  ];

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'featured') return project.featured;
    return project.category === filter;
  });

  const openModal = (project: Project, imageIndex = 0) => {
    setModal({ project, imageIndex });
  };

  const closeModal = useCallback(() => {
    setModal(null);
  }, []);

  const stepImage = useCallback((delta: number) => {
    setModal((prev) => {
      if (!prev) return null;
      const count = prev.project.screenshots?.length ?? 0;
      if (count <= 1) return prev;
      return {
        ...prev,
        imageIndex: (prev.imageIndex + delta + count) % count,
      };
    });
  }, []);

  useEffect(() => {
    if (!modal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') stepImage(1);
      if (e.key === 'ArrowLeft') stepImage(-1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modal, closeModal, stepImage]);

  const renderCardPreview = (project: Project) => {
    const screenshots = project.screenshots ?? [];

    if (screenshots.length > 0 && project.platform === 'mobile') {
      const previewShots = screenshots.slice(0, 3);
      return (
        <div className="h-64 sm:h-72 w-full rounded-xl overflow-hidden mb-6 relative bg-[#0c0a14] border border-white/10 group-hover:border-primary-500/30 transition-all duration-300 flex items-center justify-center px-4 py-4">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(168,85,247,0.16),rgba(244,63,94,0.06),transparent)] pointer-events-none" />
          <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-4 h-full">
            {previewShots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => openModal(project, idx)}
                aria-label={`View ${project.title} screenshot ${idx + 1}`}
                className={`h-full max-h-56 sm:max-h-60 aspect-[9/19] rounded-[1.25rem] border border-white/15 bg-[#08070b] p-1 shadow-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary-400/50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500/60 ${
                  idx === 2 ? 'hidden sm:block' : ''
                }`}
              >
                <img
                  src={assetUrl(shot.src)}
                  alt={shot.alt}
                  className="w-full h-full object-contain rounded-[0.95rem] bg-[#08070b]"
                  loading="lazy"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openModal(project, 0)}
            className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#08070b]/85 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-slate-200 hover:text-white hover:border-primary-400/50 transition-colors cursor-pointer"
          >
            <Images className="w-3.5 h-3.5 text-primary-400" />
            <span>
              {screenshots.length === 1
                ? 'View Screen'
                : `Explore ${screenshots.length} Screens`}
            </span>
          </button>
        </div>
      );
    }

    if (screenshots.length > 0 && project.platform === 'web') {
      const lead = screenshots[0];
      return (
        <div
          role="button"
          tabIndex={0}
          onClick={() => openModal(project, 0)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openModal(project, 0);
            }
          }}
          className="h-64 sm:h-72 w-full rounded-xl overflow-hidden mb-6 relative bg-[#0c0a14] border border-white/10 group-hover:border-primary-500/30 transition-all duration-300 flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500/60"
        >
          {/* Browser Chrome */}
          <div className="h-7 px-3 bg-white/[0.04] border-b border-white/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400/70" />
              <span className="w-2 h-2 rounded-full bg-amber-400/70" />
              <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
            </div>
            <span className="text-[10px] font-medium text-slate-400 truncate max-w-[65%]">
              {project.title}
            </span>
            <Maximize2 className="w-3 h-3 text-slate-400" />
          </div>

          {/* Screenshot Body */}
          <div className="relative flex-1 overflow-hidden bg-[#08070b]">
            <img
              src={assetUrl(lead.src)}
              alt={lead.alt}
              className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08070b]/70 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#08070b]/85 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-slate-200">
              <Images className="w-3.5 h-3.5 text-primary-400" />
              <span>
                {screenshots.length === 1
                  ? 'View Screen'
                  : `Explore ${screenshots.length} Screens`}
              </span>
            </span>
          </div>
        </div>
      );
    }

    const isPos = project.category === 'pos';
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => openModal(project, 0)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(project, 0);
          }
        }}
        className="h-48 w-full rounded-xl overflow-hidden mb-6 relative bg-[#0c0a14] border border-white/10 group-hover:border-primary-500/30 transition-all duration-300 flex flex-col items-center justify-center gap-3 px-6 text-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500/60"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_50%,rgba(168,85,247,0.14),transparent)]" />
        <div className="absolute inset-0 shimmer-bg opacity-30" />
        <div className="relative z-10 w-12 h-12 rounded-2xl bg-primary-500/10 border border-primary-500/25 flex items-center justify-center text-primary-300">
          {isPos ? <CreditCard className="w-6 h-6" /> : <Database className="w-6 h-6" />}
        </div>
        <div className="relative z-10 space-y-1">
          <p className="text-xs font-semibold text-slate-200">
            {isPos
              ? 'POS Terminal Application (Android SDK)'
              : 'Database-Driven Web Portal (PHP & MySQL)'}
          </p>
          <p className="text-[11px] text-slate-400">
            Click to view full architecture & contributions
          </p>
        </div>
      </div>
    );
  };

  const activeModalScreenshots = modal?.project.screenshots ?? [];
  const activeScreenshot =
    modal && activeModalScreenshots.length > 0
      ? activeModalScreenshots[modal.imageIndex] ?? activeModalScreenshots[0]
      : null;

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-accent-500/5 blur-3xl -z-10" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 rounded-full bg-primary-500/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-400 text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Showcase Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Featured Case Studies
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Real screenshots and breakdowns of the mobile apps, POS terminals, and web platforms I have built.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setFilter(cat.value)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                filter === cat.value
                  ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-md shadow-primary-500/10'
                  : 'glass-card border border-white/5 text-slate-400 hover:text-white hover:border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full relative group overflow-hidden gradient-border"
              >
                {/* Decorative border light */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Top line: Icon and Links */}
                  <div className="flex justify-between items-start mb-5">
                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary-400 group-hover:scale-110 group-hover:bg-primary-500/10 group-hover:text-primary-300 transition-all duration-300">
                      {project.featured ? (
                        <Award className="w-5 h-5" />
                      ) : (
                        <Folder className="w-5 h-5" />
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {project.screenshots && project.screenshots.length > 0 && (
                        <button
                          type="button"
                          onClick={() => openModal(project, 0)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-primary-500/15 border border-white/10 hover:border-primary-500/30 transition-all duration-200 cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-primary-400" />
                          <span>Gallery</span>
                        </button>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-200"
                          aria-label="GitHub Repository"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-200"
                          aria-label="Live Demo Link"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Platform-aware Visual Showcase Header */}
                  {renderCardPreview(project)}

                  {/* Project Details */}
                  <div className="space-y-3 mb-5">
                    <div className="space-y-1">
                      <p className="text-xs text-primary-400 font-bold tracking-widest uppercase">
                        {project.role}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-primary-300 transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-400">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-slate-400 font-normal leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Plain-English App Explanation */}
                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 mb-5 space-y-1.5">
                    <p className="text-[11px] font-bold text-primary-300 uppercase tracking-wider">
                      What This App Does
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {project.whatItDoes}
                    </p>
                  </div>

                  {/* Achievements Checklist (Featured on card; all inside modal) */}
                  {project.featured && project.achievements.length > 0 && (
                    <div className="space-y-2 mb-6 border-t border-white/5 pt-4">
                      <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                        Key Contributions:
                      </p>
                      <ul className="space-y-1.5">
                        {project.achievements.map((ach, idx) => (
                          <li
                            key={idx}
                            className="text-xs text-slate-400 flex items-start gap-2"
                          >
                            <span className="text-primary-500 mt-0.5">✓</span>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-[11px] font-semibold text-slate-300 group-hover:border-primary-500/10 group-hover:bg-primary-500/5 group-hover:text-primary-300 transition-all duration-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Screenshot Lightbox & Case Study Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${modal.project.title} details and screenshots`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0e0c17] border border-white/15 shadow-2xl p-5 sm:p-8 space-y-6"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary-400">
                    {modal.project.role}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {modal.project.title}
                  </h3>
                  <p className="text-sm text-slate-400">{modal.project.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close modal"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Screenshot Viewer */}
              {activeScreenshot && (
                <div className="space-y-4">
                  <div className="relative rounded-2xl bg-[#08070b] border border-white/10 p-3 sm:p-5 flex items-center justify-center min-h-[260px]">
                    <img
                      src={assetUrl(activeScreenshot.src)}
                      alt={activeScreenshot.alt}
                      className="max-h-[60vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                    />

                    {activeModalScreenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => stepImage(-1)}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#08070b]/85 border border-white/15 text-white hover:border-primary-400/60 hover:bg-primary-500/20 transition-all cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepImage(1)}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#08070b]/85 border border-white/15 text-white hover:border-primary-400/60 hover:bg-primary-500/20 transition-all cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Caption & Counter */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                    <p className="text-xs sm:text-sm text-slate-300">
                      {activeScreenshot.caption}
                    </p>
                    <span className="text-xs font-semibold text-primary-300 shrink-0">
                      {modal.imageIndex + 1} / {activeModalScreenshots.length}
                    </span>
                  </div>

                  {/* Thumbnail Strip */}
                  {activeModalScreenshots.length > 1 && (
                    <div className="flex gap-3 overflow-x-auto pb-1">
                      {activeModalScreenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() =>
                            setModal((prev) =>
                              prev ? { ...prev, imageIndex: idx } : null
                            )
                          }
                          className={`shrink-0 h-16 rounded-lg overflow-hidden border transition-all cursor-pointer bg-[#08070b] p-0.5 ${
                            idx === modal.imageIndex
                              ? 'border-primary-400 ring-2 ring-primary-500/40'
                              : 'border-white/10 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={assetUrl(shot.src)}
                            alt={shot.alt}
                            className="h-full w-auto object-contain rounded"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* App Explanation & Key Contributions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary-300">
                    What This App Does
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {modal.project.whatItDoes}
                  </p>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary-300">
                    Key Contributions
                  </p>
                  <ul className="space-y-1.5">
                    {modal.project.achievements.map((ach, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-slate-300 flex items-start gap-2"
                      >
                        <span className="text-primary-400 mt-0.5">✓</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 pt-2">
                {modal.project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
