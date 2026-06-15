/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { INTERNSHIPS } from '../data';
import { Briefcase, Milestone, Award, Star } from 'lucide-react';

interface ExperienceTimelineProps {
  activeMode: 'hybrid' | 'ai_data' | 'electrical';
}

export default function ExperienceTimeline({ activeMode }: ExperienceTimelineProps) {
  
  return (
    <section id="experience" className="py-24 border-t border-stone-200 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Titles */}
        <div className="mb-16 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-100 border border-stone-200 rounded-none text-[10px] font-mono tracking-widest text-teal-700 uppercase mb-3 font-bold">
            <Milestone className="w-3.5 h-3.5" />
            <span>Industrial Journey</span>
          </div>
          
          <h2 className="text-4xl font-sans font-black uppercase tracking-tighter text-stone-900 mb-3">
            Internship Portfolios & Practical Contributions
          </h2>
          <p className="text-stone-600 max-w-2xl text-sm leading-relaxed mx-auto lg:mx-0 font-medium">
            Professional milestones developing software systems, analytical routines, and validated electronics solutions in team configurations and labs.
          </p>
        </div>

        {/* Detailed Timeline list */}
        <div className="relative max-w-4xl mx-auto space-y-12 before:absolute before:inset-y-0 before:left-4 sm:before:left-1/2 before:w-[2px] before:bg-stone-300 before:pointer-events-none">
          {INTERNSHIPS.map((intern, idx) => {
            const isLeft = idx % 2 === 0;
            const hasAccent = activeMode === 'hybrid' || activeMode === intern.category;
            
            // Highlight matching role categories or normal opacity
            const styleClass = hasAccent 
              ? 'opacity-100' 
              : 'opacity-40 hover:opacity-100 transition-opacity duration-300';

            return (
              <motion.div
                key={intern.id}
                className={`relative flex flex-col sm:flex-row items-stretch gap-8 ${styleClass}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
              >
                {/* Visual Connector Dot */}
                <div className="absolute left-4 sm:left-1/2 -ml-2 top-0 z-20 flex items-center justify-center">
                  <div className={`w-4 h-4 rounded-none border-2 border-white flex items-center justify-center ${
                    intern.category === 'electrical' 
                      ? 'bg-amber-600' 
                      : 'bg-teal-600'
                  }`} />
                </div>

                {/* Left Side (Odd cards on Left, Even on Right in desktop) */}
                <div className={`w-full sm:w-1/2 flex items-start pl-12 sm:pl-0 ${
                  isLeft ? 'sm:justify-end sm:pr-12 text-left sm:text-right' : 'sm:order-2 sm:pl-12 text-left'
                }`}>
                  <div className="w-full space-y-2">
                    <span className="text-xs font-mono font-bold tracking-wider uppercase text-teal-700">
                      {intern.period}
                    </span>
                    <h3 className="text-2xl font-sans font-black uppercase tracking-tight text-stone-900">
                      {intern.role}
                    </h3>
                    <p className={`text-sm font-black tracking-wide font-mono ${
                      intern.category === 'electrical' ? 'text-amber-800' : 'text-teal-700'
                    }`}>
                      {intern.company}
                    </p>
                    
                    {intern.highlights && (
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-none text-[10px] font-mono mt-2 bg-gradient-to-r text-stone-800 ${
                        intern.category === 'electrical' 
                          ? 'from-amber-50 to-transparent border-l-2 border-amber-600' 
                          : 'from-teal-50 to-transparent border-l-2 border-teal-600'
                      }`}>
                        <Star className="w-3 h-3 text-teal-600 shrink-0" />
                        <span className="font-bold">{intern.highlights}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side (Actual descriptive content bullet points) */}
                <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${
                  isLeft ? 'sm:order-2 sm:pl-12' : 'sm:justify-end sm:pr-12'
                }`}>
                  <div className="p-6 rounded-none bg-white border border-stone-200 hover:border-teal-500 transition-colors h-full flex flex-col justify-between shadow-sm">
                    <ul className="space-y-3.5 mb-6 text-left">
                      {intern.description.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex gap-2 text-sm text-stone-700 leading-relaxed font-medium">
                          <span className={`h-1.5 w-1.5 rounded-none shrink-0 mt-2 ${
                            intern.category === 'electrical' ? 'bg-amber-600' : 'bg-teal-600'
                          }`} />
                          <span className="text-xs text-stone-600 leading-relaxed font-medium">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skill tags */}
                    <div className="flex flex-wrap gap-1 border-t border-stone-200 pt-4">
                      {intern.skillsGained.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-none text-[9px] font-mono font-bold text-stone-705 text-stone-700 bg-stone-100 border border-stone-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
