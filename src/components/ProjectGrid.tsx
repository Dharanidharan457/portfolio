/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CASE_STUDIES } from '../data';
import { CaseStudy } from '../types';
import { Cpu, Zap, Database, ArrowRight } from 'lucide-react';
import CaseStudyDetail from './CaseStudyDetail';

interface ProjectGridProps {
  activeMode: 'hybrid' | 'ai_data' | 'electrical';
}

export default function ProjectGrid({ activeMode }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'ai_data' | 'electrical' | 'hybrid'>('all');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  // Filter based on grid tag, but adjust default view context if candidate filter is active
  const filteredStudies = CASE_STUDIES.filter((study) => {
    // If a tag is chosen, match the tag
    if (selectedCategory !== 'all') {
      return study.category === selectedCategory;
    }
    // Otherwise, if global mode is active, keep all or emphasize that category (we do secondary filtering in CSS opacity)
    return true;
  });

  const getCategoryTheme = (category: string) => {
    switch(category) {
      case 'ai_data':
        return {
          bg: 'bg-teal-50',
          text: 'text-teal-700',
          border: 'border-teal-200/50',
          label: 'AI & Data Analytic',
          icon: <Database className="w-3.5 h-3.5" />
        };
      case 'electrical':
        return {
          bg: 'bg-amber-50',
          text: 'text-amber-800',
          border: 'border-amber-200/50',
          label: 'Electrical Eng',
          icon: <Zap className="w-3.5 h-3.5" />
        };
      case 'hybrid':
      default:
        return {
          bg: 'bg-stone-50',
          text: 'text-stone-850',
          border: 'border-[#1C1917]/20',
          label: 'Intelligent Edge',
          icon: <Cpu className="w-3.5 h-3.5" />
        };
    }
  };

  return (
    <section id="projects" className="py-24 border-t border-stone-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatePresence mode="wait">
          {!selectedCase ? (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header Title */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-stone-200 pb-8">
                <div>
                  <h2 className="text-4xl font-sans font-black uppercase tracking-tighter text-stone-900 mb-3">
                    Project Case Studies & Hardware Schematics
                  </h2>
                  <p className="text-stone-650 max-w-2xl text-sm leading-relaxed font-medium">
                    A collection of production-grade engineering deployments, from mathematical forecasting neural models to high-speed analog hardware circuits. Click on any card to study detailed pipelines, schematics, and metrics.
                  </p>
                </div>

                {/* Local Section Category Filters */}
                <div className="flex flex-wrap gap-1.5 p-1 bg-stone-100 border border-stone-200 rounded-none self-start md:self-end">
                  {[
                    { id: 'all', label: 'All Projects' },
                    { id: 'hybrid', label: 'TinyML Edge' },
                    { id: 'ai_data', label: 'AI/Data Systems' },
                    { id: 'electrical', label: 'Electrical / PCB' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id as any)}
                      className={`px-3 py-1.5 rounded-none text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-[#1C1917] text-white'
                          : 'text-stone-600 hover:text-teal-700'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredStudies.map((study) => {
                  const theme = getCategoryTheme(study.category);
                  
                  // Check if this project is emphasized or minimized based on global mode filter
                  const isEmphasized = activeMode === 'hybrid' || study.category === activeMode || (activeMode === 'ai_data' && study.category === 'hybrid') || (activeMode === 'electrical' && study.category === 'hybrid');
                  const dimClass = isEmphasized ? 'opacity-100' : 'opacity-35 hover:opacity-80 transition-all duration-300';

                  return (
                    <motion.div
                      key={study.id}
                      layoutId={`study-card-${study.id}`}
                      className={`group relative rounded-none border border-stone-200 bg-white hover:bg-stone-50 transition-all duration-300 flex flex-col overflow-hidden h-full shadow-sm ${dimClass}`}
                      whileHover={{ y: -6 }}
                    >
                      {/* Image Thumbnail Header */}
                      <div className="relative h-48 overflow-hidden bg-stone-100 border-b border-stone-200">
                        <img 
                          src={study.image} 
                          alt={study.title} 
                          className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent opacity-80" />
                        
                        {/* Dynamic Category Tag */}
                        <div className="absolute top-4 left-4">
                          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-none text-[9px] font-mono font-bold tracking-wider uppercase bg-white border border-stone-200 ${theme.text}`}>
                            {theme.icon}
                            <span>{theme.label}</span>
                          </div>
                        </div>
                      </div>

                      {/* Content Description */}
                      <div className="p-6 flex flex-col flex-grow text-left">
                        <span className="text-[10px] font-mono tracking-widest text-teal-700 uppercase mb-2 font-bold">
                          {study.period}
                        </span>
                        
                        <h3 className="text-2xl font-sans font-black uppercase tracking-tight text-stone-900 mb-2 group-hover:text-teal-700 transition-colors">
                          {study.title}
                        </h3>
                        
                        <p className="text-stone-600 text-sm leading-relaxed mb-6 flex-grow font-medium">
                          {study.summary}
                        </p>

                        {/* List of high-level project tags */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {study.tags.map((tag) => (
                            <span 
                              key={tag} 
                              className="px-2.5 py-1 rounded-none text-[10px] font-mono font-bold text-stone-60s text-stone-700 bg-stone-100 border border-stone-200/50"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Main KPI Stat panel */}
                        <div className="grid grid-cols-2 gap-4 py-3 px-4 bg-stone-50 border border-stone-250/20 rounded-none mb-6">
                          {study.impactMetrics.slice(0, 2).map((m, idx) => (
                            <div key={idx}>
                              <p className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">{m.label}</p>
                              <p className="text-lg font-mono font-bold text-teal-700 mt-1">{m.value}</p>
                            </div>
                          ))}
                        </div>

                        {/* Slide triggers */}
                        <button
                          onClick={() => setSelectedCase(study)}
                          className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-teal-700 hover:text-teal-850 font-black cursor-pointer w-full justify-between"
                          id={`btn-view-${study.id}`}
                        >
                          <span>Review Full Case Study</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>

                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CaseStudyDetail 
                study={selectedCase} 
                onBack={() => {
                  setSelectedCase(null);
                  // Dynamic smooth scrolling reset
                  setTimeout(() => {
                    const el = document.getElementById('projects');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 150);
                }} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
