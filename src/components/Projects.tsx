import React, { useState } from 'react';
import { ExternalLink, Folder, Award, Layers } from 'lucide-react';
import { Github } from './icons/BrandIcons';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, type Project } from '../data/portfolioData';

type FilterCategory = 'all' | 'featured' | 'web' | 'mobile' | 'tools';

export const Projects: React.FC = () => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<FilterCategory>('all');

  const categories: { label: string; value: FilterCategory }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Featured', value: 'featured' },
    { label: 'Web Applications', value: 'web' },
    { label: 'Mobile Apps', value: 'mobile' },
    { label: 'Dev Tools & APIs', value: 'tools' },
  ];

  const getProjectCategory = (project: Project): FilterCategory => {
    const techLower = project.tech.map(t => t.toLowerCase());
    if (project.featured && filter === 'featured') return 'featured';
    if (techLower.includes('flutter') || techLower.includes('dart') || techLower.includes('react native')) {
      return 'mobile';
    }
    if (techLower.includes('react') || techLower.includes('html5') || techLower.includes('next.js')) {
      return 'web';
    }
    return 'tools';
  };

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'featured') return project.featured;
    return getProjectCategory(project) === filter;
  });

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
            A curated selection of industrial applications, mobile systems, and open-source utilities I have built.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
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
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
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
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary-400 group-hover:scale-110 group-hover:bg-primary-500/10 group-hover:text-primary-300 transition-all duration-300">
                      {project.featured ? <Award className="w-6 h-6" /> : <Folder className="w-6 h-6" />}
                    </div>
                    
                    <div className="flex items-center gap-3">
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

                  {/* Project Screenshot / Visual Header */}
                  <div className="aspect-[16/10] w-full rounded-xl overflow-hidden mb-6 relative bg-white/5 border border-white/5 group-hover:border-primary-500/25 transition-all duration-300">
                    {project.imageUrl ? (
                      <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-primary-500/15 via-purple-500/5 to-accent-500/15 flex items-center justify-center relative overflow-hidden">
                        {/* Abstract background mesh */}
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(168,85,247,0.15),transparent)]" />
                        <div className="absolute inset-0 shimmer-bg opacity-30" />
                        <Award className="w-10 h-10 text-primary-400/40 group-hover:scale-110 group-hover:text-primary-400/60 transition-transform duration-300" />
                      </div>
                    )}
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08070b]/60 via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  {/* Project Details */}
                  <div className="space-y-3 mb-6">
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

                  {/* Achievements Checklist (Featured only) */}
                  {project.featured && project.achievements.length > 0 && (
                    <div className="space-y-2 mb-6 border-t border-white/5 pt-4">
                      <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Key Contributions:</p>
                      <ul className="space-y-1.5">
                        {project.achievements.map((ach, idx) => (
                          <li key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                            <span className="text-primary-500 mt-1">✓</span>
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
    </section>
  );
};
