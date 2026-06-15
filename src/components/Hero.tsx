/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Cpu, ChevronRight, Zap, Database, ArrowRight, Image as ImageIcon } from 'lucide-react';
import React, { useState } from 'react';
// @ts-ignore
import defaultAvatar from '../assets/images/cyber_developer_portrait_1781540043926.09.25.jpeg';

interface HeroProps {
  activeMode: 'hybrid' | 'ai_data' | 'electrical';
  setActiveMode: (mode: 'hybrid' | 'ai_data' | 'electrical') => void;
  onExploreProjects: () => void;
  onContactForm: () => void;
}

export default function Hero({ activeMode, setActiveMode, onExploreProjects, onContactForm }: HeroProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const damping = 15; // smooth tilt divider
    setRotateX(-y / damping);
    setRotateY(x / damping);
  };

  const handleCardMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };
  
  const content = {
    hybrid: {
      title: "Synthesizing AI Dashboards & Electrical Models",
      description: "I engineer smart machine learning models and dynamic electrical structures. Combining expert data analysis with power systems simulation, I design automation pipelines and IoT software setups that resolve real-world computational challenges.",
      badge: "AI & Electrical Systems Engineer"
    },
    ai_data: {
      title: "Unlocking Insights with Neural Networks & Big Data",
      description: "I build robust diagnostic algorithms, recommendation features, and interactive telemetry dashboards. Transforming raw datasets, SQL pipelines, and time-series files into automated intelligence channels.",
      badge: "AI & Data Science Specialist"
    },
    electrical: {
      title: "High-Fidelity Power Systems & MATLAB Design",
      description: "I develop dynamic power grid models, power system loads, and closed-loop feedback structures using MATLAB and Simulink. I integrate responsive IoT software interfaces to monitor mechanical systems reliably.",
      badge: "Power Systems MATLAB Architect"
    }
  };

  const currentInfo = content[activeMode];

  return (
    <section id="overview" className="relative min-h-[92vh] flex items-center pt-28 pb-12 overflow-hidden px-4 sm:px-6 lg:px-8 border-b border-stone-200">
      
      {/* Absolute Hero Backplate Glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[25%] left-[10%] w-[350px] h-[350px] bg-teal-100/50 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] bg-amber-50/40 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column Text & Controls */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Animated Badge */}
          <motion.div
            key={`badge-${activeMode}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none text-[11px] font-mono tracking-widest uppercase bg-stone-100 border border-stone-200 mb-6 text-teal-700 font-bold"
          >
            {activeMode === 'hybrid' && <Cpu className="w-3.5 h-3.5" />}
            {activeMode === 'ai_data' && <Database className="w-3.5 h-3.5" />}
            {activeMode === 'electrical' && <Zap className="w-3.5 h-3.5" />}
            <span>{currentInfo.badge}</span>
          </motion.div>

          {/* Dynamic Highlight Title */}
          <h2 className="text-[50px] sm:text-[70px] lg:text-[76px] font-sans font-black uppercase tracking-tighter text-stone-900 mb-6 leading-[0.88]">
            Hi, I'm Dharani.<br />
            <span className="relative">
              <motion.span
                key={`title-${activeMode}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-stone-900 py-1"
              >
                {currentInfo.title}
              </motion.span>
            </span>
          </h2>

          {/* Core Descriptive Text */}
          <motion.p
            key={`desc-${activeMode}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-stone-700 text-base sm:text-lg max-w-2xl leading-relaxed mb-8 font-medium"
          >
            {currentInfo.description}
          </motion.p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={onExploreProjects}
              className="px-8 py-4 bg-[#1C1917] text-white hover:bg-teal-700 font-black uppercase text-sm hover:scale-105 transition-all rounded-none cursor-pointer w-full sm:w-auto"
              id="hero-view-work"
            >
              <span>Explore Projects</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onContactForm}
              className="px-8 py-4 border border-stone-300 font-black uppercase text-sm hover:bg-[#1C1917] hover:text-white transition-all bg-white text-stone-800 rounded-none cursor-pointer w-full sm:w-auto"
              id="hero-hire-me"
            >
              <span>Connect with Me</span>
            </motion.button>
          </div>

          {/* Quick Guided Mode Swappers Inside Hero */}
          <div className="border-t border-stone-200 pt-6 flex flex-col sm:flex-row sm:items-center gap-4 w-full">
            <span className="text-[11px] font-mono tracking-widest uppercase text-stone-500 font-bold">
              Filter Dharani's Profile:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'hybrid', label: 'Full System View' },
                { id: 'ai_data', label: 'AI & Data Focus' },
                { id: 'electrical', label: 'Electrical Focus' }
              ].map((swapper) => (
                <button
                  key={swapper.id}
                  onClick={() => setActiveMode(swapper.id as any)}
                  className={`px-4 py-2 rounded-none text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                    activeMode === swapper.id
                      ? 'bg-teal-50 text-teal-800 border-2 border-teal-600 font-black'
                      : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-400'
                  }`}
                >
                  {swapper.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column Portrait Frame */}
        <div className="lg:col-span-5 flex flex-col justify-center items-center gap-4">
          <div 
            className="relative w-full max-w-[340px] aspect-square rounded-none bg-white border-2 border-stone-200 flex items-center justify-center overflow-hidden transition-all duration-300 shadow-lg cursor-crosshair"
            onMouseMove={handleCardMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleCardMouseLeave}
            style={{ 
              transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transition: isHovered ? 'box-shadow 0.3s ease' : 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.3s ease',
              boxShadow: isHovered ? '0 10px 30px rgba(13, 148, 136, 0.15)' : '0 8px 24px rgba(28,25,23,0.08)'
            }}
          >
            
            {/* Absolute Portrait background container */}

            {/* Custom Human-themed Profile Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center pointer-events-none transition-all duration-500 z-0" 
              style={{ 
                backgroundImage: `url(${defaultAvatar})`
              }} 
            />
 
          </div>

          {/* Status Block Outside the Image */}
          <div className="w-full max-w-[340px] p-4 bg-white border border-stone-200 shadow-sm transition-all duration-300">
            <div className="flex items-center gap-2 mb-1">
              <span className={`w-2.5 h-2.5 rounded-full bg-teal-600 ${isHovered ? 'animate-ping' : 'animate-pulse'}`} />
              <span className="text-[10px] font-mono uppercase text-teal-700 tracking-widest font-bold">
                PORTFOLIO IS ACTIVE
              </span>
            </div>
            <p className="text-sm text-stone-900 font-sans font-black uppercase tracking-tight">Dharani Dharan S A</p>
            <p className="text-[9px] text-stone-500 font-mono tracking-wider font-bold mt-0.5 uppercase">AI Engineer & Electrical Researcher</p>
          </div>
        </div>

      </div>
    </section>
  );
}
