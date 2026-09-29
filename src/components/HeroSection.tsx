import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, Sparkles, Camera } from 'lucide-react';
import { usePhoto } from '../context/PhotoContext';

interface HeroSectionProps {
  onOpenResume: () => void;
  onExploreClick: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenResume,
  onExploreClick,
  onContactClick,
}) => {
  const { openPhotoPicker } = usePhoto();

  return (
    <section
      id="intro"
      className="relative min-h-[82vh] w-full flex items-center justify-center overflow-hidden pt-28 pb-16"
    >
      {/* Background Subtle Gradient & Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/15 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d0f_1px,transparent_1px),linear-gradient(to_bottom,#1f293d0f_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center sm:text-left">
        <div className="flex flex-col items-center sm:items-start justify-center">
          {/* "Hello, I'm" */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl sm:text-2xl font-medium text-slate-200 mb-2"
          >
            Hello, I'm
          </motion.p>

          {/* Main Name: BHAVIKA VARMA TIRUMALARAJU in one single line */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-base min-[380px]:text-lg sm:text-xl md:text-2xl lg:text-[1.85rem] xl:text-[2.1rem] font-black tracking-tight uppercase leading-snug text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-purple-400 whitespace-nowrap block"
          >
            BHAVIKA VARMA TIRUMALARAJU
          </motion.h1>

          {/* Sub-header: CSE (AI & ML) UNDERGRADUATE */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-4 flex items-center text-sm sm:text-base font-bold tracking-widest text-slate-200 uppercase"
          >
            <span className="text-blue-300">CSE (AI & ML) UNDERGRADUATE</span>
          </motion.div>

          {/* Paragraph Bio */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal"
          >
            Building intelligent solutions with Artificial Intelligence, Machine Learning and modern software technologies.
          </motion.p>

          {/* Action Buttons: [Explore My Work] [Download Resume] [Contact Me] */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onExploreClick}
              className="px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-600/30 hover:shadow-purple-500/50 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles size={16} />
              <span>Explore My Work</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenResume}
              className="px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-purple-400 shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Download size={16} className="text-purple-400" />
              <span>Download Resume</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onContactClick}
              className="px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-400 shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Mail size={16} className="text-blue-400" />
              <span>Contact Me</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={openPhotoPicker}
              className="px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm text-purple-200 bg-purple-950/70 hover:bg-purple-900/80 border border-purple-500/50 hover:border-purple-300 shadow-lg shadow-purple-900/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Camera size={16} className="text-purple-300" />
              <span>Change Background Photo</span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
