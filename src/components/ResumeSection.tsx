/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { motion } from 'motion/react';
import { Download, FileText, GraduationCap, Award, Brain, ShieldCheck } from 'lucide-react';
import { CASE_STUDIES, INTERNSHIPS } from '../data';

interface ResumeSectionProps {
  activeMode: 'hybrid' | 'ai_data' | 'electrical';
}

export default function ResumeSection({ activeMode }: ResumeSectionProps) {
  const [driveLink, setDriveLink] = React.useState<string>(() => {
    return localStorage.getItem('dharani_drive_link') || 'https://drive.google.com/file/d/15uoII6opkQKqtgzEpzeIYbgDSDIXK5NX/view?usp=sharing';
  });
  const [isEditingLink, setIsEditingLink] = React.useState(false);
  const [tempLink, setTempLink] = React.useState(driveLink);

  const handleSaveLink = () => {
    const formatted = tempLink.startsWith('http') ? tempLink : `https://${tempLink}`;
    localStorage.setItem('dharani_drive_link', formatted);
    setDriveLink(formatted);
    setIsEditingLink(false);
  };
  
  const skillsMatrix = [
    { name: 'Artificial Intelligence (AI)', rating: '95%', category: 'ai_data' },
    { name: 'Generative AI & LLM Prompts', rating: '93%', category: 'ai_data' },
    { name: 'Machine Learning', rating: '94%', category: 'ai_data' },
    { name: 'Exploratory Data Analysis', rating: '92%', category: 'ai_data' },
    { name: 'Python Data Science Ecosystem', rating: '95%', category: 'ai_data' },
    { name: 'Power Systems Design (MATLAB)', rating: '90%', category: 'electrical' },
    { name: 'Simulink Network Modeling', rating: '88%', category: 'electrical' },
    { name: 'IoT Software Integrations', rating: '91%', category: 'hybrid' }
  ];

  const educations = [
    {
      degree: 'Bachelors in Electrical and Electronics Engineering (3rd Year)',
      institution: 'Kongunadu College Of Engineering and Technology',
      period: '2023 - 2027',
      GPA: 'CGPA: 8.21 / 10.0',
      coursework: ['Power Systems Simulation', 'MATLAB Automation', 'Signal & System Modeling', 'Analog Circuits', 'Python Programming']
    },
    {
      degree: 'Artificial Intelligence and Data Science Certificate',
      institution: 'Indian Institute of Technology (IIT), Indore',
      period: '2024 - 2026',
      GPA: 'Honor Certificate',
      coursework: ['Deep Learning', 'Generative Artificial Intelligence', 'Exploratory Data Science', 'Statistical Regression']
    },
    {
      degree: 'Higher Secondary Education (Maths-Biology)',
      institution: 'Brindavan Matriculation Higher Secondary School, Namakkal',
      period: '2022 - 2023',
      GPA: '76.0% Aggregate',
      coursework: ['Physics', 'Chemistry', 'Mathematics', 'Biology']
    }
  ];

  const accomplishments = [
    {
      title: 'Outstanding Project Recognition',
      organization: 'IoT Smart Fan Cleaning System Team',
      detail: 'Successfully constructed and published simulated tests of automated reverse motor torque diagnostics with MATLAB logic.'
    },
    {
      title: 'Data Science Performance Commendation',
      organization: 'Skillfied Mentor Internship Program',
      detail: 'Honored for rapid end-to-end prototyping and integration of predictive customer analytics dashboards.'
    }
  ];

  // Triggers dynamic export and download of a real, print-ready, clean Text/Markdown Resume
  const triggerResumeDownload = () => {
    const resumeText = `==================================================================
DHARANI DHARAN S A - AI & ELECTRICAL SYSTEMS PORTFOLIO RESUME
==================================================================
Email: dharanidharanarul703@gmail.com
Phone: +91 87785 62457
LinkedIn: linkedin.com/in/dharanidharan33
GitHub: github.com/dharanidharan703
Location: Chennai, Tamil Nadu, India

------------------------------------------------------------------
PROFESSIONAL SUMMARY
------------------------------------------------------------------
Experienced systems researcher specialized in Artificial Intelligence, Generative AI,
Machine Learning, and Electrical Power Engineering. Skilled in designing dynamic power grid models
and closed-loop feedback controllers using MATLAB/Simulink, developing automated software pipelines
with Python, analyzing robust dataset arrays, and deploying responsive telemetry models.

------------------------------------------------------------------
EDUCATIONAL BACKGROUND
------------------------------------------------------------------
${educations.map((edu) => `
* ${edu.degree}
  Institution: ${edu.institution}
  Period: ${edu.period} | Achievement: ${edu.GPA}
  Key Coursework: ${edu.coursework.join(', ')}
`).join('\n')}

------------------------------------------------------------------
PROFESSIONAL INTERNSHIP PORTFOLIOS
------------------------------------------------------------------
${INTERNSHIPS.map((intern) => `
1. Role: ${intern.role}
   Company: ${intern.company}
   Duration: ${intern.period}
   Highlights: ${intern.highlights || 'None'}
   Key Achievements:
   ${intern.description.map((b) => `  - ${b}`).join('\n')}
`).join('\n')}

------------------------------------------------------------------
ENGINEERING CASE STUDIES
------------------------------------------------------------------
${CASE_STUDIES.map((study) => `
* Name: ${study.title} (${study.subtitle})
  Impact: ${study.impactMetrics.map(m => `${m.label}: ${m.value}`).join(' | ')}
  Challenge: ${study.challenge}
  Hardware/Platform Layers: ${study.pipelineOrHardware.join(', ')}
`).join('\n')}

------------------------------------------------------------------
TECHNICAL CORE SKILL METRICS
------------------------------------------------------------------
${skillsMatrix.map(s => ` - ${s.name}: ${s.rating}`).join('\n')}

==================================================================
Generated via Dharani Dharan's Dynamic Portfolio Portal
==================================================================`;


    const blob = new Blob([resumeText], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'Dharani_Dharan_Resume.md');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-24 border-t border-stone-200 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-100 border border-stone-200 rounded-none text-[10px] font-mono tracking-widest text-teal-700 uppercase mb-3 font-bold">
            <FileText className="w-3.5 h-3.5" />
            <span>Document Core</span>
          </div>
          
          <h2 className="text-4xl font-sans font-black uppercase tracking-tighter text-stone-900 mb-3">
            Recruiter Resume Dossier & Credentials
          </h2>
          <p className="text-stone-600 max-w-2xl text-sm leading-relaxed mx-auto font-medium">
            Review detailed credentials, educational tracks, and validated skill indexes. Trigger a complete markdown resume at the checkout panel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-12">
          
          {/* Left Column: Education & Achievements */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
            
            {/* Education Block */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono tracking-widest uppercase text-stone-500 flex items-center gap-2 font-bold">
                <GraduationCap className="w-4 h-4 text-teal-700" />
                <span>Academic Foundation</span>
              </h3>

              {educations.map((edu, idx) => (
                <div key={idx} className="p-6 rounded-none border border-stone-201 border-stone-205 bg-white text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <h4 className="text-base font-sans font-black uppercase tracking-tight text-stone-900 leading-tight">
                      {edu.degree}
                    </h4>
                    <span className="text-xs font-mono text-teal-700 shrink-0 font-bold">
                      {edu.GPA}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-stone-500 mb-4 font-bold">{edu.institution} ({edu.period})</p>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span key={course} className="px-2.5 py-0.5 rounded-none text-[10px] font-mono text-stone-700 bg-stone-100 border border-stone-200">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements Block */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono tracking-widest uppercase text-stone-500 flex items-center gap-2 font-bold">
                <Award className="w-4 h-4 text-teal-700" />
                <span>Selected Achievements</span>
              </h3>

              <div className="space-y-3.5 text-left">
                {accomplishments.map((acc, idx) => (
                  <div key={idx} className="p-5 rounded-none border border-stone-200 bg-white shadow-sm">
                    <span className="text-[10px] font-mono text-teal-700 uppercase tracking-widest font-black block mb-1">
                      {acc.organization}
                    </span>
                    <h4 className="text-xs font-sans font-black uppercase text-stone-900 mb-2 leading-relaxed">
                      {acc.title}
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed font-medium">
                      {acc.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Skill Radar Core */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-none border border-stone-200 bg-white h-full flex flex-col justify-between shadow-sm">
              
              <div className="space-y-5 text-left">
                <h3 className="text-xs font-mono tracking-widest uppercase text-stone-500 flex items-center gap-2 mb-2 font-bold">
                  <Brain className="w-4 h-4 text-teal-700" />
                  <span>Technical Competencies Scale</span>
                </h3>

                <div className="space-y-4">
                  {skillsMatrix.map((skill, idx) => {
                    const hasAccent = activeMode === 'hybrid' || activeMode === skill.category;
                    const fillWidth = skill.rating;

                    return (
                      <div key={idx} className={`space-y-1.5 transition-all duration-300 ${hasAccent ? 'opacity-100' : 'opacity-35 hover:opacity-100'}`}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-stone-905 text-stone-900 font-mono font-bold">{skill.name}</span>
                          <span className={`font-mono font-bold ${skill.category === 'electrical' ? 'text-amber-800 font-black' : 'text-teal-750 text-teal-700'}`}>
                            {skill.rating}
                          </span>
                        </div>
                        <div className="h-2 rounded-none bg-stone-100 overflow-hidden p-[1px] border border-stone-250">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: fillWidth }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: idx * 0.05 }}
                            className={`h-full rounded-none ${
                              skill.category === 'electrical' 
                                ? 'bg-amber-600' 
                                : 'bg-teal-600'
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* download resume bar instructions */}
              <div className="flex items-center gap-3 p-4 bg-stone-50 border border-stone-200 rounded-none mt-6">
                <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                <p className="text-[10px] text-stone-500 leading-relaxed font-mono font-bold">
                  MD FORMAT PROTOCOL ENSURES MAX COMPATIBILITY WITH RECRUITER ATS PARSING SYSTEMS.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Big download action bottom prompt */}
        <div className="p-6 rounded-none border border-stone-200 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 mt-8 shadow-sm">
          <div className="text-left">
            <h4 className="text-base font-sans font-black uppercase tracking-tight text-stone-900 mb-1.5">
              Ready to download or view Dharani's detailed portfolio resume?
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed max-w-xl font-medium">
              Includes comprehensive chronological experience logs, details of academic engineering coursework, specific contact information, and summarized system components models.
            </p>
            
            {/* Dynamic URL configuration link */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-stone-400 font-bold">Active Google Drive link:</span>
              {isEditingLink ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={tempLink}
                    onChange={(e) => setTempLink(e.target.value)}
                    className="bg-stone-50 border border-teal-600 px-2 py-1 text-xs font-mono text-teal-800 focus:outline-none focus:border-teal-700 w-64"
                  />
                  <button
                    onClick={handleSaveLink}
                    className="px-2 py-1 bg-teal-600 text-white text-[10px] font-mono tracking-wider font-bold uppercase cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setTempLink(driveLink);
                      setIsEditingLink(false);
                    }}
                    className="px-2 py-1 bg-stone-200 text-stone-700 text-[10px] font-mono tracking-wider uppercase cursor-pointer border border-stone-300"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <code className="text-[10px] font-mono text-teal-700 bg-stone-100 border border-stone-200 px-2 py-0.5 truncate max-w-[280px]">
                    {driveLink}
                  </code>
                  <button
                    onClick={() => {
                      setTempLink(driveLink);
                      setIsEditingLink(true);
                    }}
                    className="text-[9px] font-mono text-teal-650 hover:text-teal-800 hover:underline cursor-pointer font-black"
                  >
                    [Edit URL]
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {/* Google Drive Link */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href={driveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white rounded-none border border-stone-300 text-stone-800 hover:text-white hover:bg-stone-900 text-xs font-mono tracking-widest font-black uppercase cursor-pointer transition-all text-center"
              id="google-drive-resume"
            >
              <FileText className="w-4 h-4 text-teal-750" />
              <span>Open Drive Resume</span>
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={triggerResumeDownload}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-none bg-[#1C1917] text-white hover:bg-teal-700 text-xs font-mono tracking-widest font-black uppercase cursor-pointer shadow-md active:scale-95 focus:outline-none"
              id="download-resume-bottom"
            >
              <Download className="w-4 h-4" />
              <span>Download MD Resume</span>
            </motion.button>
          </div>
        </div>

      </div>
    </section>
  );
}
