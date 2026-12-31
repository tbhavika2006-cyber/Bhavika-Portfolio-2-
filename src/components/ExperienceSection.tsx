import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { motion } from 'framer-motion';
import { INTERNSHIPS_DATA } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {

  return (
    <section id="experience" className="relative py-14 sm:py-18 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase mb-8">
            Intern<span className="text-purple-400">ships</span>
          </h2>
        </ScrollReveal>

        {/* 2-Column Internships Grid with scroll-triggered slide and fade */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {INTERNSHIPS_DATA.map((intern, idx) => (
            <ScrollReveal key={intern.id} direction="up" delay={0.15 + idx * 0.08} duration={0.65}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl p-6 sm:p-7 bg-[#090e28]/95 border border-indigo-900/50 hover:border-purple-600/50 shadow-xl transition-all flex flex-col justify-between backdrop-blur-md h-full"
              >
                <div>
                  {/* Header with Circular Logo & Title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-tr ${intern.gradient || 'from-purple-500 to-indigo-600'} flex items-center justify-center p-0.5 shrink-0 shadow-md`}
                    >
                      <div
                        className={`w-full h-full rounded-full bg-[#0d1433] flex items-center justify-center text-xs font-bold ${intern.initialsColor || 'text-purple-300'}`}
                      >
                        {intern.logoInitials || 'INT'}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white tracking-wide">
                        {intern.role}
                      </h3>
                      <p className="text-xs text-slate-300 flex items-center gap-1.5 font-medium mt-0.5">
                        <span>
                          {intern.company}
                          {intern.collaboration ? ` (${intern.collaboration})` : ''}
                        </span>
                      </p>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">
                        {intern.period} | {intern.location}
                      </p>
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pl-1">
                    {intern.achievements.map((item, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-2">
                        <span className="text-purple-400 text-base leading-none">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
