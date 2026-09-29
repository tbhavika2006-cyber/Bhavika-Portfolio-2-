import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { motion } from 'framer-motion';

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
          {/* Card 1: InAmigos Foundation */}
          <ScrollReveal direction="up" delay={0.15} duration={0.65}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl p-6 sm:p-7 bg-[#090e28]/95 border border-indigo-900/50 hover:border-indigo-600/50 shadow-xl transition-all flex flex-col justify-between backdrop-blur-md h-full"
            >
              <div>
                {/* Header with Circular Logo & Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center p-0.5 shrink-0 shadow-md">
                    <div className="w-full h-full rounded-full bg-[#0d1433] flex items-center justify-center text-xs font-bold text-cyan-300">
                      IAF
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide">
                      Machine Learning Intern
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1.5 font-medium mt-0.5">
                      <span>InAmigos Foundation</span>
                    </p>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      August 2026 | Remote, India
                    </p>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Delivered predictive models and automated data analytics modules.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Conducted exploratory data analysis (EDA).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Performed statistical validation and feature scaling.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Worked on pattern recognition.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Earned Certificate of Appreciation and Letter of Recommendation.</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Card 2: SmartBridge (Google Cloud Collaboration) */}
          <ScrollReveal direction="up" delay={0.25} duration={0.65}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl p-6 sm:p-7 bg-[#090e28]/95 border border-indigo-900/50 hover:border-purple-600/50 shadow-xl transition-all flex flex-col justify-between backdrop-blur-md h-full"
            >
              <div>
                {/* Header with Circular Logo & Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-red-500 to-blue-500 flex items-center justify-center p-0.5 shrink-0 shadow-md">
                    <div className="w-full h-full rounded-full bg-[#0d1433] flex items-center justify-center text-xs font-bold text-amber-300">
                      GCP
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide">
                      Generative AI Intern
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1.5 font-medium mt-0.5">
                      <span>SmartBridge (Google Cloud Collaboration)</span>
                    </p>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      May 2026 – July 2026 | Remote, India
                    </p>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Completed Google Cloud collaborative GenAI curriculum.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Worked with machine learning concepts and cloud model training workflows.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Explored virtual sandboxes.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Deployed test cases for fine-tuned LLM agents.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400 text-base leading-none">•</span>
                    <span>Developed interactive analytics web portals.</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
