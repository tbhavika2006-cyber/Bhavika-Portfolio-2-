import React from 'react';
import { Code2, Brain } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { motion } from 'framer-motion';

export const SkillsSection: React.FC = () => {
  const programmingSkills = [
    'C',
    'Python',
    'Data Structures',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
  ];

  const aiMlSkills = [
    'Python',
    'TensorFlow',
    'Scikit-Learn',
    'Computer Vision',
    'Deep Learning',
    'Google Cloud',
    'Vertex AI',
    'Git',
    'GitHub',
    'VS Code',
  ];

  return (
    <section id="skills" className="relative py-14 sm:py-18 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase mb-8">
            Technical <span className="text-purple-400">Skills</span>
          </h2>
        </ScrollReveal>

        {/* 2-Column Skills Cards with sliding and pop animations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Card 1: Programming & Core */}
          <ScrollReveal direction="right" delay={0.15} duration={0.65}>
            <div className="rounded-2xl p-6 sm:p-7 bg-[#090e28]/95 border border-indigo-900/50 hover:border-indigo-600/50 shadow-xl transition-all backdrop-blur-md">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Code2 size={22} />
                </div>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  Programming & Core
                </h3>
              </div>

              {/* Pill Tags */}
              <div className="flex flex-wrap gap-2.5">
                {programmingSkills.map((skill, sIdx) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-[#12193b] border border-slate-700/60 hover:border-purple-400 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: AI / ML & Tools */}
          <ScrollReveal direction="left" delay={0.25} duration={0.65}>
            <div className="rounded-2xl p-6 sm:p-7 bg-[#090e28]/95 border border-indigo-900/50 hover:border-purple-600/50 shadow-xl transition-all backdrop-blur-md">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Brain size={22} />
                </div>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  AI / ML & Tools
                </h3>
              </div>

              {/* Pill Tags */}
              <div className="flex flex-wrap gap-2.5">
                {aiMlSkills.map((skill, sIdx) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-[#12193b] border border-slate-700/60 hover:border-purple-400 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
