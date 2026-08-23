import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#08070b] text-[#e2e8f0] font-sans antialiased selection:bg-primary-500/20 selection:text-white relative">
      {/* Fixed Ambient Background Glows */}
      <div className="fixed inset-0 pointer-events-none -z-50 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary-600/5 blur-[120px] animate-float-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-accent-500/3 blur-[120px] animate-float-medium" />
      </div>

      {/* Navigation Header */}
      <Navbar />
      
      {/* Scrollable Content Container */}
      <main className="max-w-7xl mx-auto relative overflow-hidden">
        <Hero />
        
        {/* Horizontal Dividers for Structure */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        
        <Projects />
        
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        
        <Skills />
        
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        
        <Experience />
        
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4" />
        
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
};

export default App;
