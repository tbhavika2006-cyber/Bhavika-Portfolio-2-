import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GraduationCap, Brain, Code2, Briefcase } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { motion } from 'framer-motion';

export const AboutSection: React.FC = () => {
  const cards = [
    {
      icon: <GraduationCap size={28} className="text-blue-400" />,
      title: 'B.Tech CSE',
      subtitle: '(AI & ML)',
    },
    {
      icon: <Brain size={28} className="text-purple-400" />,
      title: 'AI + ML',
      subtitle: 'Specialization',
    },
    {
      icon: <Code2 size={28} className="text-sky-400" />,
      title: 'Featured',
      subtitle: 'Projects',
    },
    {
      icon: <Briefcase size={28} className="text-pink-400" />,
      title: 'Internship',
      subtitle: 'Experiences',
    },
  ];

  return (
    <section id="about" className="relative py-16 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading + Bio Prose with scroll fade-in */}
          <div className="lg:col-span-6 flex flex-col">
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
                About <span className="text-purple-400">Me</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                {PERSONAL_INFO.aboutBio}
              </p>
            </ScrollReveal>
          </div>

          {/* Right Column: 4 Rounded Stat Cards with staggered scroll reveal */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {cards.map((c, idx) => (
              <ScrollReveal
                key={idx}
                direction="up"
                delay={0.15 + idx * 0.1}
                duration={0.6}
              >
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl p-5 bg-[#090d24]/90 border border-indigo-900/50 hover:border-purple-500/50 hover:bg-[#0c1232] transition-all flex flex-col items-center justify-center text-center shadow-lg group backdrop-blur-md"
                >
                  <div className="p-2.5 rounded-xl bg-slate-900/80 mb-3 group-hover:scale-110 transition-transform">
                    {c.icon}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-white tracking-wide leading-tight">
                    {c.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-tight">
                    {c.subtitle}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
