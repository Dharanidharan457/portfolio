/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CircuitBackground from './components/CircuitBackground';
import ProjectGrid from './components/ProjectGrid';
import ExperienceTimeline from './components/ExperienceTimeline';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import { ArrowUp, Sparkles, Cpu, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [activeMode, setActiveMode] = useState<'hybrid' | 'ai_data' | 'electrical'>('hybrid');
  
  // State for prefilling contact fields when using the freelance fee configurator
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [prefilledMessage, setPrefilledMessage] = useState('');

  // 1. Scroll-Spy tracker: Updates active state of nav links based on raw screen boundaries
  useEffect(() => {
    const sections = ['overview', 'projects', 'experience', 'resume', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for header
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Quote aggregator: Transfer proposal from estimator to form input values
  const handleQuoteTransfer = (quoteText: string, serviceTitle: string) => {
    setPrefilledMessage(quoteText);
    setPrefilledSubject(`Freelance Inquiry: ${serviceTitle}`);
    
    // Smooth transition downstream to contact section
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReturnToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('overview');
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8F4] text-[#1C1917] overflow-x-hidden selection:bg-teal-100 selection:text-teal-900">
      
      {/* Dynamic Background Board loops */}
      <div className="fixed inset-0 z-0 select-none pointer-events-none">
        <CircuitBackground />
      </div>

      {/* Header Sticky Component */}
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        activeMode={activeMode}
        setActiveMode={setActiveMode}
      />

      {/* App Body Content */}
      <main className="relative z-10">
        
        {/* Hero Section */}
        <Hero 
          activeMode={activeMode}
          setActiveMode={setActiveMode}
          onExploreProjects={() => {
            const el = document.getElementById('projects');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          onContactForm={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />

        {/* Case Studies grid with modal drawers */}
        <ProjectGrid activeMode={activeMode} />

        {/* Chronological Internship records */}
        <ExperienceTimeline activeMode={activeMode} />

        {/* Skill visualizer & download cards */}
        <ResumeSection activeMode={activeMode} />

        {/* Form and physical credentials list */}
        <ContactSection 
          prefilledMessage={prefilledMessage} 
          prefilledSubject={prefilledSubject} 
        />

      </main>

      {/* Aesthetic Footer & Top-arrow trigger */}
      <footer className="relative z-10 border-t border-stone-200 bg-[#F3EFE6] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-none bg-stone-100 border border-stone-300 flex items-center justify-center">
              <Cpu className={`w-4.5 h-4.5 ${activeMode === 'electrical' ? 'text-stone-800' : 'text-teal-600'}`} />
            </div>
            <div className="text-left font-mono">
              <p className="text-xs font-black text-stone-900 tracking-wider">
                DHARANI DHARAN S A
              </p>
              <p className="text-[9px] text-teal-600 uppercase tracking-widest leading-none mt-1 font-bold">
                AI Engineer & Electrical Researcher • Professional Portfolio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[10px] font-mono text-stone-500 flex items-center gap-1.5 font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>Verified Secure Connection</span>
            </span>
            <button
              onClick={handleReturnToTop}
              className="inline-flex items-center justify-center p-2.5 rounded-none border border-stone-300 bg-white hover:bg-teal-600 hover:text-white text-stone-800 transition-all cursor-pointer focus:outline-none"
              id="footer-back-to-top"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </footer>

    </div>
  );
}
