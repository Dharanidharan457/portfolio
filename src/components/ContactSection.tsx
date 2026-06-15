/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, RotateCcw } from 'lucide-react';

interface ContactSectionProps {
  prefilledMessage: string;
  prefilledSubject: string;
}

export default function ContactSection({ prefilledMessage, prefilledSubject }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sendState, setSendState] = useState<'idle' | 'validating' | 'handshake' | 'transmitting' | 'success'>('idle');
  const [transmissionStepText, setTransmissionStepText] = useState('');

  // Handle auto-fills when freelance quotes are triggered
  useEffect(() => {
    if (prefilledMessage) {
      setFormData((prev) => ({
        ...prev,
        message: prefilledMessage,
        subject: prefilledSubject || 'Project Inquiry'
      }));
    }
  }, [prefilledMessage, prefilledSubject]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Recruiter or Client Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format';
    }
    if (!formData.message.trim()) newErrors.message = 'Please input a short project scope description';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Trigger sequential electronic sending simulator
    setSendState('validating');
    setTransmissionStepText('Analyzing fields and verifying mail integrity...');

    setTimeout(() => {
      setSendState('handshake');
      setTransmissionStepText('Initializing handshakes with Dharani mailservers...');
    }, 1200);

    setTimeout(() => {
      setSendState('transmitting');
      setTransmissionStepText('Encrypting parameters and piping vector data blocks...');
    }, 2400);

    setTimeout(() => {
      setSendState('success');
      setTransmissionStepText('Message transmitted successfully! Dharani will review shortly.');
    }, 3800);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSendState('idle');
    setTransmissionStepText('');
  };

  const contactChannels = [
    {
      icon: <Mail className="w-5 h-5 text-teal-700" />,
      label: 'Email Inquiries',
      value: 'dharanidharanarul703@gmail.com',
      href: 'mailto:dharanidharanarul703@gmail.com'
    },
    {
      icon: <Phone className="w-5 h-5 text-teal-700" />,
      label: 'Direct Mobile',
      value: '+91 87785 62457',
      href: 'tel:+918778562457'
    },
    {
      icon: <MapPin className="w-5 h-5 text-teal-700" />,
      label: 'Primary Location',
      value: 'Namakkal, Tamil Nadu, India',
      href: 'https://maps.google.com/?q=Chennai,TamilNadu,India'
    },
    {
      icon: <Linkedin className="w-5 h-5 text-teal-700" />,
      label: 'LinkedIn Profile',
      value: 'linkedin.com/in/dharanidharan33',
      href: 'https://www.linkedin.com/in/dharanidharan33'
    },
    {
      icon: <Github className="w-5 h-5 text-teal-700" />,
      label: 'GitHub Repositories',
      value: 'github.com/dharanidharan703',
      href: 'https://github.com/dharanidharan703'
    },
  ];

  return (
    <section id="contact" className="py-24 border-t border-stone-200 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Elements */}
        <div className="mb-16 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-100 border border-stone-200 rounded-none text-[10px] font-mono tracking-widest text-teal-700 uppercase mb-3 font-bold">
            <Mail className="w-3.5 h-3.5" />
            <span>Secure Portals</span>
          </div>
          
          <h2 className="text-4xl font-sans font-black uppercase tracking-tighter text-stone-900 mb-3">
            Recruiter Gateway & Direct Communication
          </h2>
          <p className="text-stone-600 max-w-2xl text-sm leading-relaxed mx-auto lg:mx-0 font-medium">
            Have an open internship, research scope, or hardware integration project? File an automated inquiry or access direct directories below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Direct channels list */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-xs font-mono tracking-widest uppercase text-stone-500 block mb-2 font-bold font-mono text-left">
                Direct Contact Nodes
              </h3>
              
              <div className="space-y-3.5 text-left">
                {contactChannels.map((chan, idx) => (
                  <motion.a
                    key={idx}
                    href={chan.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.01, backgroundColor: '#FAF8F4' }}
                    className="p-4.5 rounded-none border border-stone-200 bg-white hover:border-teal-500 flex items-center gap-4 transition-all focus:outline-none shadow-sm"
                    id={`contact-channel-${idx}`}
                  >
                    <div className="p-2 bg-stone-50 rounded-none border border-stone-200 shrink-0">
                      {chan.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-stone-400 uppercase tracking-widest leading-none mb-1 font-bold">
                        {chan.label}
                      </p>
                      <p className="text-sm font-mono text-stone-900 break-all leading-snug font-bold">
                        {chan.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-none border border-teal-200 bg-teal-50/50 space-y-2 text-left">
              <span className="text-[10px] font-mono text-teal-800 uppercase tracking-widest font-black block mb-1">
                Response Timespan commitment
              </span>
              <p className="text-xs text-stone-704 text-stone-600 leading-relaxed font-semibold">
                Inquiries are monitored regularly. Recruitment messages regarding deep learning algorithms, MATLAB power flows, or PCB circuits are typically evaluated in less than 6 business hours.
              </p>
            </div>
          </div>

          {/* Right Column: Transmission Form */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="p-6 sm:p-8 rounded-none border border-stone-200 bg-white h-full flex flex-col justify-between shadow-sm">
              
              <AnimatePresence mode="wait">
                {sendState === 'idle' ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] font-mono uppercase text-stone-500 text-left block font-bold tracking-widest">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="e.g. John Doe"
                          className="w-full px-4 py-3 rounded-none bg-stone-50 border border-stone-200 text-sm text-stone-950 placeholder-stone-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-100 transition-colors font-mono"
                          id="form-name-input"
                        />
                        {errors.name && (
                          <p className="text-[10px] font-mono text-rose-600 mt-1 font-bold">{errors.name}</p>
                        )}
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] font-mono uppercase text-stone-500 text-left block font-bold tracking-widest">
                          E-mail ID *
                        </label>
                        <input
                          type="text"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="partner@company.com"
                          className="w-full px-4 py-3 rounded-none bg-stone-50 border border-stone-200 text-sm text-stone-950 placeholder-stone-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-105 transition-colors font-mono"
                          id="form-email-input"
                        />
                        {errors.email && (
                          <p className="text-[10px] font-mono text-rose-600 mt-1 font-bold">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Subject line */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-mono uppercase text-stone-500 text-left block font-bold tracking-widest">
                        Subject Line
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="Inquiry about engineering task / interview"
                        className="w-full px-4 py-3 rounded-none bg-stone-50 border border-stone-200 text-sm text-stone-955 placeholder-stone-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-100/30 transition-colors font-mono"
                        id="form-subject-input"
                      />
                    </div>

                    {/* Message body */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-mono uppercase text-stone-500 text-left block font-bold tracking-widest">
                        Details & Message *
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Write down the specifications or job opportunities..."
                        className="w-full px-4 py-3 rounded-none bg-stone-50 border border-stone-200 text-sm text-stone-950 placeholder-stone-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-100/30 transition-colors font-mono resize-none leading-relaxed"
                        id="form-message-input"
                      />
                      {errors.message && (
                        <p className="text-[10px] font-mono text-rose-600 mt-1 font-bold">{errors.message}</p>
                      )}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-none bg-[#1C1917] text-white hover:bg-teal-700 font-mono tracking-widest uppercase text-xs font-black cursor-pointer shadow-md active:scale-95 focus:outline-none"
                      id="form-submit-btn"
                    >
                      <Send className="w-4 h-4" />
                      <span>Transmit Message Circuit</span>
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="loading-success-states"
                    className="flex flex-col items-center justify-center text-center h-full min-h-[350px]"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    
                    {sendState !== 'success' ? (
                      <div className="space-y-6">
                        {/* Circular animated pulse representing active electronic packet processing */}
                        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-500 opacity-20" />
                          <div className="relative rounded-full h-12 w-12 bg-white border-2 border-teal-600 flex items-center justify-center">
                            <Send className="w-5 h-5 text-teal-650 text-teal-700 animate-pulse" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <p className="text-stone-800 font-mono text-sm tracking-wider uppercase font-black">
                            {sendState.toUpperCase()} ACTIVE
                          </p>
                          <p className="text-xs text-stone-500 max-w-sm mx-auto font-mono">
                            {transmissionStepText}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                          <div className="relative rounded-full h-14 w-14 bg-teal-50 border border-teal-500 flex items-center justify-center text-teal-700 shadow-md">
                            <CheckCircle2 className="w-7 h-7" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-xl font-sans font-black text-stone-900 uppercase tracking-tight">Transmission Complete</h4>
                          <p className="text-xs text-stone-605 text-stone-600 leading-relaxed max-w-sm mx-auto font-medium">
                            {transmissionStepText}
                          </p>
                          <button
                            onClick={handleReset}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-100 hover:bg-stone-200 border border-stone-300 text-[10px] font-mono uppercase tracking-widest text-stone-702 font-black text-stone-700 cursor-pointer transition-all rounded-none"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Send another transmission</span>
                          </button>
                        </div>
                      </div>
                    )}

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
