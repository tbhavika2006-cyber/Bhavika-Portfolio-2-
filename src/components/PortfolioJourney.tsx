import React, { useEffect, useState } from 'react';
import { JOURNEY_STEPS } from '../data/portfolioData';

interface PortfolioJourneyProps {
  activeSection: string;
  onSelectSection: (id: string) => void;
}

export const PortfolioJourney: React.FC<PortfolioJourneyProps> = ({
  activeSection,
  onSelectSection,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside
      aria-label="Portfolio Journey Navigation"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5 select-none pointer-events-auto"
    >
      <div className="flex items-center gap-2 mb-1 pr-1 text-[10px] font-mono tracking-widest text-slate-400 uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
        <span>PORTFOLIO JOURNEY</span>
      </div>

      <div className="relative flex flex-col gap-2.5 bg-slate-950/75 backdrop-blur-md p-2.5 rounded-xl border border-slate-800/80 shadow-2xl">
        {/* Subtle vertical track */}
        <div
          className="absolute right-[19px] top-4 bottom-4 w-[2px] bg-slate-800 -z-0"
          aria-hidden="true"
        >
          <div
            className="w-full bg-blue-500 transition-all duration-300"
            style={{ height: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
          />
        </div>

        {JOURNEY_STEPS.map((step) => {
          const isActive = activeSection === step.id;
          return (
            <button
              key={step.id}
              onClick={() => onSelectSection(step.id)}
              className="group relative flex items-center justify-end gap-3 z-10 py-0.5 text-right transition-all"
              title={`${step.index} ${step.title}`}
            >
              {/* Tooltip / Label */}
              <span
                className={`text-[11px] font-mono tracking-wider transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-blue-400 font-bold translate-x-0 opacity-100'
                    : 'text-slate-400 opacity-60 group-hover:opacity-100 group-hover:text-slate-200'
                }`}
              >
                <span className="text-slate-500 mr-1.5 text-[10px]">{step.index}</span>
                {step.label}
              </span>

              {/* Node indicator */}
              <div
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-500 ring-4 ring-blue-500/20 scale-125 shadow-lg shadow-blue-500/50'
                    : 'bg-slate-900 border border-slate-700 group-hover:border-blue-400 group-hover:scale-110'
                }`}
              >
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
