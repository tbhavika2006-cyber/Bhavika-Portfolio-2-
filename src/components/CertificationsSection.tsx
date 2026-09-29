import React from 'react';
import { Trophy, Star } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { motion } from 'framer-motion';

export const CertificationsSection: React.FC = () => {
  const certifications = [
    {
      id: 'gcp',
      title: 'GenAI Fundamentals',
      issuer: 'Google Cloud',
      year: '2026',
      logoInitials: 'GCP',
      gradient: 'from-amber-500 via-red-500 to-blue-500',
    },
    {
      id: 'inamigos',
      title: 'Machine Learning Internship',
      issuer: 'InAmigos Foundation',
      year: 'August 2026',
      logoInitials: 'IAF',
      gradient: 'from-cyan-500 via-blue-600 to-indigo-700',
    },
    {
      id: 'mahindra',
      title: 'Employability Skill Training',
      issuer: 'Mahindra Pride / Naandi',
      year: '2026',
      logoInitials: 'MPT',
      gradient: 'from-red-600 via-orange-500 to-amber-500',
    },
  ];

  return (
    <section id="certifications" className="relative py-14 sm:py-18 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Certifications (7 cols) */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase mb-6">
                Certific<span className="text-purple-400">ations</span>
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {certifications.map((cert, idx) => (
                <ScrollReveal
                  key={cert.id}
                  direction="up"
                  delay={0.15 + idx * 0.1}
                  duration={0.6}
                >
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="rounded-2xl p-4 bg-[#090e28]/95 border border-indigo-900/50 hover:border-purple-500/50 shadow-xl transition-all flex flex-col justify-between backdrop-blur-md h-full"
                  >
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${cert.gradient} flex items-center justify-center p-0.5 mb-3 shadow-md`}>
                      <div className="w-full h-full rounded-full bg-[#0d1433] flex items-center justify-center text-[10px] font-bold text-slate-200">
                        {cert.logoInitials}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {cert.issuer}
                      </p>
                      <p className="text-[10px] font-mono text-purple-300 mt-0.5">
                        {cert.year}
                      </p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right: Achievements & Leadership (5 cols) */}
          <div id="achievements" className="lg:col-span-5">
            <ScrollReveal direction="up" delay={0.15}>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase mb-6">
                Achievements & <span className="text-purple-400">Leadership</span>
              </h2>
            </ScrollReveal>

            <div className="space-y-4">
              {/* Item 1: Technical Events */}
              <ScrollReveal direction="left" delay={0.2} duration={0.65}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="rounded-2xl p-4 sm:p-5 bg-[#090e28]/95 border border-indigo-900/50 hover:border-purple-500/50 shadow-xl transition-all flex items-start gap-4 backdrop-blur-md"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-900/50 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0">
                    <Trophy size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">
                      Technical Events
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Active coordinator and participant in college-level coding events and technical hackathons.
                    </p>
                  </div>
                </motion.div>
              </ScrollReveal>

              {/* Item 2: Sports & Cultural */}
              <ScrollReveal direction="left" delay={0.3} duration={0.65}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="rounded-2xl p-4 sm:p-5 bg-[#090e28]/95 border border-indigo-900/50 hover:border-purple-500/50 shadow-xl transition-all flex items-start gap-4 backdrop-blur-md"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-900/50 border border-indigo-500/40 flex items-center justify-center text-indigo-300 shrink-0">
                    <Star size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">
                      Sports & Cultural
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Represented Vignan Institute in volleyball and badminton; directed cultural programs and workshops.
                    </p>
                  </div>
                </motion.div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
