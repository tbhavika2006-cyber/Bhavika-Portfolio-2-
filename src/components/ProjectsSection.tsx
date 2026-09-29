import React from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { motion } from 'framer-motion';

interface ProjectsSectionProps {
  onOpenProjectDemo: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenProjectDemo }) => {
  return (
    <section id="projects" className="relative py-14 sm:py-18 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase mb-8">
            Featured <span className="text-purple-400">Projects</span>
          </h2>
        </ScrollReveal>

        {/* 4 Cards in 1 Row / Responsive Grid with staggered scroll animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROJECTS_DATA.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              direction="up"
              delay={0.1 + idx * 0.1}
              duration={0.65}
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                onClick={() => onOpenProjectDemo(project)}
                className="rounded-2xl overflow-hidden bg-[#090e28]/95 border border-indigo-900/50 hover:border-purple-500/60 shadow-xl transition-all flex flex-col justify-between cursor-pointer group backdrop-blur-md h-full"
              >
                <div>
                  {/* Project Image Banner */}
                  <div className="aspect-[16/10] overflow-hidden bg-slate-950 relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090e28] via-transparent to-transparent opacity-80" />
                  </div>

                  {/* Title */}
                  <div className="p-4">
                    <h3 className="text-sm sm:text-base font-bold text-white tracking-wide group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>

                    {/* Tech Tags Pills */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium text-slate-300 bg-[#12193b] border border-slate-700/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
