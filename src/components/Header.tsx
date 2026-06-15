/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Cpu, Zap, BarChart3, Binary } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  activeMode: 'hybrid' | 'ai_data' | 'electrical';
  setActiveMode: (mode: 'hybrid' | 'ai_data' | 'electrical') => void;
}

export default function Header({ 
  activeSection, 
  setActiveSection, 
  activeMode, 
  setActiveMode 
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'projects', label: 'Case Studies' },
    { id: 'experience', label: 'Experience' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' }
  ];

  const modeStyles = {
    hybrid: {
      accent: 'from-teal-700 to-amber-700 bg-gradient-to-r bg-clip-text text-transparent font-black',
      border: 'border-stone-200 hover:border-stone-300',
      activeRing: 'ring-1 ring-teal-600/20'
    },
    ai_data: {
      accent: 'text-teal-700 font-semibold',
      border: 'border-stone-200 hover:border-stone-350',
      activeRing: 'ring-1 ring-teal-600/30'
    },
    electrical: {
      accent: 'text-stone-900 border-b-2 border-teal-600 pb-0.5',
      border: 'border-stone-200 hover:border-stone-300',
      activeRing: 'ring-1 ring-teal-600/20'
    }
  };

  const currentModeInfo = modeStyles[activeMode];

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F4]/85 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Brand Logo */}
        <motion.div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => handleNavClick('overview')}
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative w-9 h-9 rounded-none flex items-center justify-center bg-stone-100 border border-stone-200 overflow-hidden">
            <motion.div 
              className={`absolute inset-0 bg-teal-600 opacity-10`}
              animate={{
                background: activeMode === 'hybrid' 
                  ? 'linear-gradient(135deg, #0d9488, #b45309)' 
                  : activeMode === 'ai_data' 
                  ? 'linear-gradient(135deg, #0d9488, #2dd4bf)' 
                  : 'linear-gradient(135deg, #1e293b, #64748b)'
              }}
            />
            {activeMode === 'hybrid' && <Binary className="w-5 h-5 text-teal-600" id="icon-hybrid" />}
            {activeMode === 'ai_data' && <BarChart3 className="w-5 h-5 text-teal-600" id="icon-aidata" />}
            {activeMode === 'electrical' && <Zap className="w-5 h-5 text-stone-705" id="icon-elec" />}
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tighter uppercase text-stone-900 font-sans flex items-center gap-1.5 leading-none">
              Dharani Dharan S A
            </h1>
            <p className="text-[9px] text-teal-600 font-mono tracking-widest uppercase mt-1">
              {activeMode === 'hybrid' ? 'AI & Electrical' : activeMode === 'ai_data' ? 'Data & deep learning' : 'circuit designer'}
            </p>
          </div>
        </motion.div>

        {/* Desktop Central Navigation Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="relative text-xs font-mono font-bold tracking-widest uppercase transition-colors py-2 px-1 focus:outline-none cursor-pointer"
              style={{
                color: activeSection === item.id 
                  ? '#0D9488' 
                  : '#57534E'
              }}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div 
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0D9488]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Dynamic Mode Switcher (Recruiter Filter) */}
        <div className="hidden lg:flex items-center gap-2 p-1 bg-stone-100 border border-stone-200 rounded-none">
          {(['hybrid', 'ai_data', 'electrical'] as const).map((mode) => {
            const isSelected = activeMode === mode;
            let label = 'Hybrid';
            let icon = <Cpu className="w-3.5 h-3.5" />;
            if (mode === 'ai_data') {
              label = 'AI / Data';
              icon = <BarChart3 className="w-3.5 h-3.5" />;
            } else if (mode === 'electrical') {
              label = 'Electrical';
              icon = <Zap className="w-3.5 h-3.5" />;
            }

            return (
              <button
                key={mode}
                onClick={() => setActiveMode(mode)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-none text-[10px] font-mono tracking-wider uppercase transition-all focus:outline-none cursor-pointer ${
                  isSelected 
                    ? 'text-stone-900 font-bold' 
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeModePill"
                    className={`absolute inset-0 rounded-none bg-stone-200 opacity-50`}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
                {isSelected && (
                  <motion.div
                    layoutId="activeModeBorder"
                    className="absolute inset-0 rounded-none border border-stone-300"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
                <span className={isSelected ? 'text-teal-600' : 'text-stone-400'}>
                  {icon}
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile menu trigger & switcher combo */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Quick toggle button */}
          <button 
            onClick={() => {
              const modes = ['hybrid', 'ai_data', 'electrical'] as const;
              const nextIndex = (modes.indexOf(activeMode) + 1) % modes.length;
              setActiveMode(modes[nextIndex]);
            }}
            className="p-2 rounded-lg bg-stone-100 border border-stone-200 text-stone-500 hover:text-stone-800"
            id="mobile-mode-switcher"
          >
            {activeMode === 'hybrid' && <Cpu className="w-4 h-4 text-teal-600" />}
            {activeMode === 'ai_data' && <BarChart3 className="w-4 h-4 text-teal-600" />}
            {activeMode === 'electrical' && <Zap className="w-4 h-4 text-amber-600" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-stone-100 border border-stone-200 text-stone-500 hover:text-stone-800"
            id="mobile-menu-trigger"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-stone-200 bg-[#FAF8F4]/98 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-4 py-6 space-y-3 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="w-full text-left py-2 px-3 rounded-lg text-sm font-mono tracking-wider uppercase hover:bg-stone-100"
                  style={{
                    color: activeSection === item.id 
                      ? '#0D9488' 
                      : '#57534E'
                  }}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-stone-200">
                <p className="text-[10px] text-stone-400 font-mono tracking-widest uppercase mb-3 px-3">
                  Aesthetic Filter / Recruiter Scope
                </p>
                <div className="grid grid-cols-3 gap-2 px-2">
                  {(['hybrid', 'ai_data', 'electrical'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => {
                        setActiveMode(mode);
                        setMobileMenuOpen(false);
                      }}
                      className={`py-2 px-1 rounded-md text-[9px] font-mono tracking-wider uppercase border text-center ${
                        activeMode === mode 
                          ? 'bg-teal-50 border-teal-500 text-teal-700 font-bold'
                          : 'border-stone-200 text-stone-500 bg-white'
                      }`}
                    >
                      {mode === 'hybrid' ? 'Hybrid' : mode === 'ai_data' ? 'AI/Data' : 'EE / Hardware'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
