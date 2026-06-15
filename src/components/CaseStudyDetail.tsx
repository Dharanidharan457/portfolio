/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Cpu, Zap, Database, Terminal, Layers } from 'lucide-react';
import { CaseStudy } from '../types';

interface CaseStudyDetailProps {
  study: CaseStudy;
  onBack: () => void;
}

export default function CaseStudyDetail({ study, onBack }: CaseStudyDetailProps) {
  
  const getCategoryTheme = (category: string) => {
    switch(category) {
      case 'ai_data':
        return {
          text: 'text-teal-700',
          border: 'border-teal-200',
          bg: 'bg-teal-50',
          glow: 'shadow-sm',
          icon: <Database className="w-5 h-5" />
        };
      case 'electrical':
        return {
          text: 'text-amber-850',
          border: 'border-amber-200',
          bg: 'bg-amber-50',
          glow: 'shadow-sm',
          icon: <Zap className="w-5 h-5" />
        };
      case 'hybrid':
      default:
        return {
          text: 'text-stone-850',
          border: 'border-stone-300',
          bg: 'bg-stone-100',
          glow: 'shadow-sm',
          icon: <Cpu className="w-5 h-5" />
        };
    }
  };

  const theme = getCategoryTheme(study.category);

  return (
    <div className="w-full relative text-left">
      
      {/* Return Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 group text-xs font-mono font-bold tracking-wider uppercase text-white hover:text-white mb-8 bg-[#1C1917] border border-stone-300 px-4 py-2.5 rounded-none cursor-pointer hover:bg-teal-700 transition-all"
        id="case-study-back-btn"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        <span>Return to Grid</span>
      </button>

      {/* Case Study Grid Backdrop Decorator (No telemetry logs) */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-teal-100/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Hero Header Block */}
      <div className="mb-12 border-b border-stone-200 pb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className={`p-2 rounded-none border ${theme.bg} ${theme.border} ${theme.text}`}>
            {theme.icon}
          </div>
          <span className="text-xs font-mono tracking-widest text-teal-700 uppercase font-bold">
            {study.period} • Detailed Case Study
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black text-stone-900 mb-4 tracking-tighter leading-none uppercase">
          {study.title}
        </h1>
        
        <p className="text-stone-600 text-lg max-w-3xl font-medium">
          {study.subtitle}
        </p>
      </div>

      {/* Main Core Layout Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Conceptual narratives (Challenge, Platform, Solution) */}
        <div className="lg:col-span-7 space-y-10">
          
          {/* Brief High level pitch card */}
          <div className="p-6 bg-white border border-stone-200 rounded-none">
            <h3 className="text-xs font-mono tracking-wider uppercase text-stone-500 mb-3 flex items-center gap-1.5 font-bold">
              <Layers className="w-4 h-4 text-teal-600" />
              <span>Project Summary Overview</span>
            </h3>
            <p className="text-stone-850 text-base leading-relaxed font-medium">
              {study.summary}
            </p>
          </div>

          {/* 1. The Challenge */}
          <div>
            <h3 className="text-xs font-mono tracking-wider uppercase text-stone-500 mb-4 flex items-center gap-2 font-bold">
              <span className="w-1.5 h-1.5 rounded-none bg-teal-600" />
              <span>1. Defining The Problem & Constraints</span>
            </h3>
            <div className="bg-white border border-stone-205 p-6 rounded-none">
              <p className="text-stone-650 text-sm leading-relaxed font-medium">
                {study.challenge}
              </p>
            </div>
          </div>

          {/* 2. Platform / Specifications */}
          <div>
            <h3 className="text-xs font-mono tracking-wider uppercase text-stone-500 mb-4 flex items-center gap-2 font-bold">
              <span className="w-1.5 h-1.5 rounded-none bg-teal-600" />
              <span>2. Hardware Bill or Tool Pipeline</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {study.pipelineOrHardware.map((item, idx) => (
                <div key={idx} className="flex gap-3 p-4 rounded-none border border-stone-200 bg-white">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span className="text-stone-700 text-xs font-mono leading-normal font-bold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. The Implementation & Solution */}
          <div>
            <h3 className="text-xs font-mono tracking-wider uppercase text-stone-500 mb-4 flex items-center gap-2 font-bold">
              <span className="w-1.5 h-1.5 rounded-none bg-teal-600" />
              <span>3. Engineering Execution</span>
            </h3>
            <div className="bg-white border border-stone-200 p-6 rounded-none space-y-4">
              <p className="text-stone-650 text-sm leading-relaxed font-medium">
                {study.solution}
              </p>
              {study.technicalDetails && (
                <p className="text-stone-500 text-xs border-t border-stone-200 pt-4 leading-relaxed font-medium">
                  <strong className="text-teal-700 font-mono uppercase tracking-wider text-[10px] block mb-1.5 font-bold">Deep-Dive Implementation Note:</strong>
                  {study.technicalDetails}
                </p>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Metrics, Codes, Circuit diagrams */}
        <div className="lg:col-span-5 space-y-8 animate-[fadeIn_0.5s_ease-out]">
          
          {/* Key Deliverables & Achievements Panel */}
          <div className={`p-6 rounded-none border ${theme.border} bg-white ${theme.glow}`}>
            <h3 className="text-xs font-mono tracking-wider uppercase text-stone-900 mb-4 flex items-center gap-2 font-bold">
              <span>Performance and Impact Metrics</span>
            </h3>
            
            <div className="space-y-4 divide-y divide-stone-200">
              {study.impactMetrics.map((m, idx) => (
                <div key={idx} className="pt-3 first:pt-0 flex items-center justify-between">
                  <span className="text-xs font-mono text-stone-500 font-bold">{m.label}</span>
                  <span className={`text-base font-mono font-bold ${theme.text}`}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real code compiler mock editor (no fake telemetry) */}
          {study.codeOrCircuitSnippet && (
            <div className="rounded-none border border-stone-300 overflow-hidden bg-[#faf7f2] shadow-sm">
              
              {/* Terminal Header */}
              <div className="px-4 py-2.5 bg-stone-105 border-b border-stone-200 flex items-center justify-between bg-stone-100">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-stone-500" />
                  <span className="text-[10px] font-mono text-stone-500 font-bold">
                    {study.category === 'electrical' ? 'MPPT_Controller.cpp' : 'AnomalyDetector.py'}
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-none bg-teal-600" />
                  <div className="w-2 h-2 rounded-none bg-stone-400" />
                  <div className="w-2 h-2 rounded-none bg-stone-200" />
                </div>
              </div>

              {/* Code Panel */}
              <div className="p-4 overflow-x-auto text-[11px] font-mono text-teal-850 leading-relaxed bg-stone-50 border-t border-stone-100">
                <pre>{study.codeOrCircuitSnippet}</pre>
              </div>

            </div>
          )}

          {/* Prompting contact redirect */}
          <div className="p-6 bg-white border border-stone-200 rounded-none text-center space-y-4 shadow-sm">
            <h4 className="text-sm font-sans font-black uppercase tracking-tight text-stone-900">Interested in these technical skillsets?</h4>
            <p className="text-xs text-stone-605 leading-relaxed max-w-sm mx-auto font-medium text-stone-600">
              You can get in contact with Dharani for custom embedded PCB designs, AI edge classifiers, or big data integrations under the Contact form.
            </p>
            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-teal-700 uppercase tracking-widest hover:text-teal-900 cursor-pointer font-black"
            >
              <span>Get in Touch Directly</span>
              <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
