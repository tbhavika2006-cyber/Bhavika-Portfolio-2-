import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { usePhoto } from '../context/PhotoContext';
import { Mail, Phone, MapPin, Linkedin, Github, Camera } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { motion } from 'framer-motion';

export const ContactSection: React.FC = () => {
  const { photoSrc, openPhotoPicker } = usePhoto();

  return (
    <section id="contact" className="relative py-14 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Rounded Bottom Banner Container with Framer Motion reveal */}
        <ScrollReveal direction="up" delay={0.15} duration={0.7}>
          <motion.div
            whileHover={{ scale: 1.005 }}
            transition={{ duration: 0.3 }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0d143a]/95 via-[#101742]/95 to-[#0d143a]/95 border border-indigo-700/50 p-6 sm:p-10 shadow-2xl backdrop-blur-xl"
          >
            {/* Subtle glow effect */}
            <div className="absolute -top-24 -left-24 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              {/* Left: Bhavika's Circular Portrait & Catchphrase */}
              <div className="flex items-center gap-6 sm:gap-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.25 }}
                  className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-purple-400/60 shadow-[0_0_30px_rgba(168,85,247,0.35)] shrink-0 bg-slate-950"
                >
                  <img
                    src={photoSrc}
                    alt="Bhavika Varma"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>

                <div>
                  <p className="text-xl sm:text-2xl font-bold text-white tracking-wide leading-tight">
                    Let's Build Something
                  </p>
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-purple-400 tracking-tight leading-tight mt-0.5">
                    Intelligent Together.
                  </p>
                </div>
              </div>

              {/* Right: Contact Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-300">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-2 hover:text-white transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-900/40 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 group-hover:scale-110 transition-transform">
                    <Mail size={14} />
                  </div>
                  <span>{PERSONAL_INFO.email}</span>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="flex items-center gap-2 hover:text-white transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-purple-900/40 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 group-hover:scale-110 transition-transform">
                    <Phone size={14} />
                  </div>
                  <span>{PERSONAL_INFO.phone}</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-indigo-900/40 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 group-hover:scale-110 transition-transform">
                    <Linkedin size={14} />
                  </div>
                  <span className="truncate max-w-[220px]">{PERSONAL_INFO.linkedinHandle}</span>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 shrink-0 group-hover:scale-110 transition-transform">
                    <Github size={14} />
                  </div>
                  <span>{PERSONAL_INFO.githubHandle}</span>
                </a>

                <div className="flex items-center gap-2 sm:col-span-2 text-slate-400 mt-1">
                  <div className="w-7 h-7 rounded-lg bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <MapPin size={14} />
                  </div>
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>

        {/* Minimal Copyright note */}
        <div className="mt-8 text-center text-xs font-mono text-slate-500">
          © 2026 {PERSONAL_INFO.name}. All rights reserved.
        </div>
      </div>
    </section>
  );
};
