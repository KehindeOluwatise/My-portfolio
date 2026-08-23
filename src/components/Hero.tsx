import React from 'react';
import { Mail, FileDown, ArrowRight, Sparkles, Smartphone, Terminal, Cpu, X as XIcon } from 'lucide-react';
import { Github, Linkedin } from './icons/BrandIcons';
import { motion, type Variants } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { profile } = portfolioData;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
  };

  const floatVariants = (delay: number): Variants => ({
    animate: {
      y: [0, -12, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        repeatType: 'reverse' as const,
        ease: 'easeInOut' as const,
        delay: delay,
      },
    },
  });

  return (
    <section 
      id="home" 
      className="min-h-screen pt-28 md:pt-36 flex items-center relative overflow-hidden"
    >
      {/* Dynamic Background Gradients */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-primary-600/8 blur-3xl -z-10 animate-float-slow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-accent-500/4 blur-3xl -z-10 animate-float-medium" />
      
      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Intro Text */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left space-y-6"
        >
          {/* Accent Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-400 text-xs font-semibold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Available for Hire</span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight font-sans tracking-tight text-white"
          >
            Hi, I'm <span className="text-gradient font-extrabold">{profile.name}</span>
          </motion.h1>

          <motion.h2 
            variants={itemVariants}
            className="text-2xl sm:text-3xl font-semibold text-slate-300 font-sans tracking-tight"
          >
            {profile.title}
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-400 max-w-xl font-normal leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex gap-4 items-center pt-2">
            <a 
              href={profile.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 rounded-xl glass-card border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/35 hover:scale-110 active:scale-95 transition-all duration-200"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href={profile.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 rounded-xl glass-card border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/35 hover:scale-110 active:scale-95 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            {profile.twitter && (
              <a 
                href={profile.twitter} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-xl glass-card border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/35 hover:scale-110 active:scale-95 transition-all duration-200"
                aria-label="Twitter"
              >
                <XIcon className="w-5 h-5" />
              </a>
            )}
            <a 
              href={`mailto:${profile.email}`} 
              className="p-3 rounded-xl glass-card border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/35 hover:scale-110 active:scale-95 transition-all duration-200"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Primary Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#projects"
              className="glow-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-bold text-sm shadow-lg shadow-primary-500/10 hover:shadow-primary-500/25 active:scale-95 transition-all duration-200"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card border border-white/8 text-white font-bold text-sm hover:bg-white/5 hover:border-white/20 active:scale-95 transition-all duration-200"
            >
              <FileDown className="w-4 h-4" />
              <span>Download CV</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Premium Graphic Representation */}
        <div className="lg:col-span-5 relative flex justify-center items-center h-[350px] sm:h-[450px]">
          {/* Main Glowing Orbit Background */}
          <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-white/5 bg-radial from-primary-500/5 to-transparent flex items-center justify-center">
            <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-dashed border-white/10 animate-[spin_60s_linear_infinite]" />
          </div>

          {/* Core Central Avatar / Monogram Card */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 50, damping: 15, delay: 0.5 }}
            className="w-44 h-44 sm:w-56 sm:h-56 rounded-3xl glass-card gradient-border flex items-center justify-center shadow-2xl relative z-10"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary-500/15 to-accent-500/15" />
            <div className="text-center">
              <span className="text-4xl sm:text-5xl font-extrabold tracking-wider text-white bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </span>
              <p className="text-[10px] sm:text-xs text-primary-400 font-semibold tracking-widest uppercase mt-2">
                Engineered for Impact
              </p>
            </div>
          </motion.div>

          {/* Floating Feature Cards */}
          
          {/* Card 1: Flutter / Mobile */}
          <motion.div 
            variants={floatVariants(0)}
            animate="animate"
            className="absolute top-8 sm:top-12 left-6 sm:left-12 glass-card p-3 rounded-2xl border border-white/10 flex items-center gap-3 shadow-lg z-20"
          >
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-white">Flutter Dev</p>
              <p className="text-[10px] text-slate-400">Cross-Platform</p>
            </div>
          </motion.div>

          {/* Card 2: React / Web */}
          <motion.div 
            variants={floatVariants(1.5)}
            animate="animate"
            className="absolute bottom-8 sm:bottom-12 right-4 sm:right-10 glass-card p-3 rounded-2xl border border-white/10 flex items-center gap-3 shadow-lg z-20"
          >
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-white">React & TS</p>
              <p className="text-[10px] text-slate-400">Clean Architecture</p>
            </div>
          </motion.div>

          {/* Card 3: DevOps / Cloud */}
          <motion.div 
            variants={floatVariants(3)}
            animate="animate"
            className="absolute bottom-16 sm:bottom-24 left-2 sm:left-4 glass-card p-3 rounded-2xl border border-white/10 flex items-center gap-3 shadow-lg z-20"
          >
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-white">DevOps ready</p>
              <p className="text-[10px] text-slate-400">CI/CD & Cloud</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
