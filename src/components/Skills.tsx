import React from 'react';
import * as LucideIcons from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

// Helper to lookup Lucide icons dynamically
const SkillIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  const IconComponent = (LucideIcons as any)[name] || LucideIcons.HelpCircle;
  return <IconComponent className={className} />;
};

export const Skills: React.FC = () => {
  const { skillCategories } = portfolioData;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-primary-600/5 blur-3xl -z-10 animate-pulse duration-8000" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-accent-500/5 blur-3xl -z-10 animate-pulse duration-6000" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-400 text-xs font-semibold uppercase tracking-wider">
            <LucideIcons.Wrench className="w-3.5 h-3.5" />
            <span>Abilities & Toolkits</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Technical Skillset
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A comprehensive overview of libraries, frameworks, architectures, and operations tools I leverage in my work.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden gradient-border"
            >
              {/* Corner accent glow */}
              <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-primary-500/10 blur-xl pointer-events-none" />

              <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-2 pb-3 border-b border-white/5">
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    {/* Skill Info */}
                    <div className="flex justify-between items-center text-sm font-medium">
                      <div className="flex items-center gap-2.5 text-slate-200">
                        <div className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-primary-400 flex items-center justify-center">
                          <SkillIcon name={skill.iconName} className="w-4 h-4" />
                        </div>
                        <span className="font-semibold">{skill.name}</span>
                      </div>
                      <span className="text-primary-400 font-bold">{skill.level}%</span>
                    </div>

                    {/* Skill Level Progress Bar */}
                    <div className="h-2 w-full bg-white/5 border border-white/5 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                        className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full relative overflow-hidden"
                      >
                        <div className="absolute inset-0 shimmer-bg" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
