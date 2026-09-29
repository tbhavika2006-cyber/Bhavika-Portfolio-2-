import React from 'react';
import { GraduationCap, BookOpen, School } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { motion } from 'framer-motion';

export const EducationSection: React.FC = () => {
  const educationItems = [
    {
      id: 'btech',
      icon: <GraduationCap size={22} className="text-white" />,
      degree: 'B.Tech in CSE (AI & ML)',
      institution: "Vignan's Institute of Engineering for Women",
      period: '2023 – 2027',
      score: 'CGPA: 70.9%',
    },
    {
      id: 'intermediate',
      icon: <BookOpen size={20} className="text-white" />,
      degree: 'Intermediate (MPC)',
      institution: 'Sri Chaitanya College',
      period: '2021 – 2023',
      score: 'Score: 68.9%',
    },
    {
      id: 'ssc',
      icon: <School size={20} className="text-white" />,
      degree: 'Secondary School (SSC)',
      institution: 'Mahathi School',
      period: '2020 – 2021',
      score: 'GPA: 10/10',
    },
  ];

  return (
    <section id="education" className="relative py-14 sm:py-18 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase mb-8">
            Educa<span className="text-purple-400">tion</span>
          </h2>
        </ScrollReveal>

        {/* Horizontal Connected Timeline Container */}
        <div className="relative">
          {/* Subtle horizontal connecting line on desktop with animated width reveal */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="hidden md:block absolute top-[44px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-indigo-800 via-purple-600 to-indigo-800 -z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {educationItems.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                direction="up"
                delay={0.2 + idx * 0.15}
                duration={0.65}
              >
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl p-5 bg-[#0a0f2b]/90 border border-indigo-900/40 hover:border-purple-500/50 shadow-xl transition-all flex flex-col items-center md:items-start text-center md:text-left group backdrop-blur-md"
                >
                  {/* Connected Node Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 via-purple-600 to-purple-800 flex items-center justify-center shadow-lg shadow-purple-600/30 mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>

                  {/* Degree Title */}
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {item.degree}
                  </h3>

                  {/* Institution */}
                  <p className="text-xs text-slate-300 mt-1 leading-snug">
                    {item.institution}
                  </p>

                  {/* Period */}
                  <p className="text-xs font-mono text-slate-400 mt-2">
                    {item.period}
                  </p>

                  {/* Score */}
                  <p className="text-xs font-mono font-bold text-purple-300 mt-1">
                    {item.score}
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
