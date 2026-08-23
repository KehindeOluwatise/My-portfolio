import React, { useState } from 'react';
import { Briefcase, GraduationCap, Calendar, History } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const { experience, education } = portfolioData;
  const [activeTab, setActiveTab] = useState<'work' | 'edu'>('work');

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 18 },
    },
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-primary-500/5 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-accent-500/5 blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-400 text-xs font-semibold uppercase tracking-wider">
            <History className="w-3.5 h-3.5" />
            <span>Timeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Journey & Experience
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            My professional career timeline, detailing corporate engineering experience, internships, and educational benchmarks.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center gap-4 mb-16">
          <button
            onClick={() => setActiveTab('work')}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer ${
              activeTab === 'work'
                ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/10'
                : 'glass-card border border-white/5 text-slate-400 hover:text-white hover:border-white/10'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Work Experience</span>
          </button>
          <button
            onClick={() => setActiveTab('edu')}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer ${
              activeTab === 'edu'
                ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/10'
                : 'glass-card border border-white/5 text-slate-400 hover:text-white hover:border-white/10'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Education</span>
          </button>
        </div>

        {/* Tab Content Panels */}
        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="relative border-l-2 border-white/10 pl-6 sm:pl-8 ml-4 space-y-12"
        >
          {/* Vertical Progress Bar Tracker */}
          <div className="absolute top-0 left-[-2px] h-full w-[2px] bg-gradient-to-b from-primary-500 via-accent-500 to-transparent origin-top" />

          {activeTab === 'work' ? (
            experience.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="relative group"
              >
                {/* Timeline node icon */}
                <div className="absolute -left-[45px] sm:-left-[53px] top-1.5 w-9 h-9 rounded-xl glass-card border border-white/10 flex items-center justify-center text-primary-400 group-hover:bg-primary-500 group-hover:text-white group-hover:border-primary-500 transition-all duration-300 z-10">
                  <Briefcase className="w-4 h-4" />
                </div>

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 relative gradient-border">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors duration-200">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-primary-400">
                        {item.company}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 text-slate-300 text-xs font-semibold border border-white/5">
                      <Calendar className="w-3.5 h-3.5 text-primary-400" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {item.description.map((bullet, idx) => (
                      <li key={idx} className="text-slate-400 text-sm leading-relaxed flex items-start gap-2.5">
                        <span className="text-primary-500 mt-1.5 select-none text-[8px]">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills Utilized */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md bg-white/5 text-[10px] font-semibold text-slate-400 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            education.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="relative group"
              >
                {/* Timeline node icon */}
                <div className="absolute -left-[45px] sm:-left-[53px] top-1.5 w-9 h-9 rounded-xl glass-card border border-white/10 flex items-center justify-center text-primary-400 group-hover:bg-primary-500 group-hover:text-white group-hover:border-primary-500 transition-all duration-300 z-10">
                  <GraduationCap className="w-4 h-4" />
                </div>

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 relative gradient-border">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors duration-200">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-semibold text-primary-400">
                        {item.institution}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 text-slate-300 text-xs font-semibold border border-white/5">
                      <Calendar className="w-3.5 h-3.5 text-primary-400" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed font-normal">
                    {item.details}
                  </p>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    </section>
  );
};
